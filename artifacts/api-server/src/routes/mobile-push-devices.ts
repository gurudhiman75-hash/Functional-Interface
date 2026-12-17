import { storyMessage, type StoryAlert } from "../shared/notification-copy";
import { randomUUID } from "node:crypto";
import { Router } from "express";

import { sqlClient } from "../lib/db";
import { authenticate } from "../middlewares/auth";

const router=Router();
const PLATFORMS=new Set(["android","ios","web"]);
function text(value:unknown,max=2000){return typeof value==="string"?value.trim().slice(0,max):"";}

async function canonicalUserId(firebaseUid:string){
  const rows=await sqlClient`
    SELECT u.id::text AS id
    FROM identity.auth_identities ai
    JOIN identity.users u ON u.id=ai.user_id
    WHERE ai.provider='firebase' AND ai.provider_subject=${firebaseUid}
      AND u.deleted_at IS NULL AND u.status='active'::user_status
    LIMIT 1
  `;
  return rows[0]?.id?String(rows[0].id):null;
}

router.use(authenticate);

router.post("/mobile/push-devices",async(req,res)=>{
  try{
    const firebaseUid=req.user?.id??"";
    const userId=await canonicalUserId(firebaseUid);
    if(!userId)return void res.status(409).json({error:"Complete your ExamTree student profile before enabling notifications.",code:"MOBILE_PUSH_PROFILE_REQUIRED"});
    const token=text(req.body?.token,4096);
    const platform=text(req.body?.platform,20);
    if(token.length<20||!PLATFORMS.has(platform))return void res.status(400).json({error:"A valid push token and platform are required.",code:"MOBILE_PUSH_DEVICE_INVALID"});
    const appVersion=text(req.body?.appVersion,80);
    const locale=text(req.body?.locale,40);
    const id=randomUUID();
    await sqlClient`
      INSERT INTO platform.mobile_push_devices (id,user_id,firebase_uid,token,platform,app_version,locale,is_active,last_seen_at,created_at,updated_at)
      VALUES (${id}::uuid,${userId}::uuid,${firebaseUid},${token},${platform},${appVersion},${locale},true,now(),now(),now())
      ON CONFLICT (token) DO UPDATE SET
        user_id=EXCLUDED.user_id,firebase_uid=EXCLUDED.firebase_uid,platform=EXCLUDED.platform,
        app_version=EXCLUDED.app_version,locale=EXCLUDED.locale,is_active=true,last_seen_at=now(),updated_at=now()
    `;
    res.status(201).json({registered:true});
  }catch(error){console.error("Unable to register push device",error);res.status(500).json({error:"Unable to register push device",code:"MOBILE_PUSH_DEVICE_REGISTER_FAILED"});}
});

router.delete("/mobile/push-devices",async(req,res)=>{
  try{
    const firebaseUid=req.user?.id??"";const token=text(req.body?.token,4096);
    if(!token)return void res.status(400).json({error:"Push token is required.",code:"MOBILE_PUSH_TOKEN_REQUIRED"});
    await sqlClient`UPDATE platform.mobile_push_devices SET is_active=false,updated_at=now() WHERE firebase_uid=${firebaseUid} AND token=${token}`;
    res.json({registered:false});
  }catch(error){console.error("Unable to unregister push device",error);res.status(500).json({error:"Unable to unregister push device",code:"MOBILE_PUSH_DEVICE_UNREGISTER_FAILED"});}
});


router.get("/mobile/notifications",async(req,res)=>{
  try{
    const firebaseUid=req.user?.id??"";
    const userId=await canonicalUserId(firebaseUid);
    if(!userId)return void res.status(404).json({error:"Student profile not found.",code:"MOBILE_PUSH_PROFILE_NOT_FOUND"});
    const rows=await sqlClient`
      SELECT
        c.id::text AS "campaignId", c.audience, MAX(u.display_name) AS "displayName",
        (array_agg(coalesce(nullif(p.preferred_language_code,''),dev.locale,'en') ORDER BY d.sent_at DESC,d.id))[1] AS language,
        c.title,
        c.body,
        c.image_url AS "imageUrl",
        c.destination_type AS "destinationType",
        c.destination_value AS "destinationValue",
        CASE WHEN MAX(d.opened_at) IS NULL THEN 'sent' ELSE 'opened' END AS status,
        MAX(d.sent_at) AS "sentAt",
        MAX(d.opened_at) AS "openedAt",
        MAX(COALESCE(d.read_at,d.opened_at)) AS "readAt"
      FROM platform.mobile_notification_deliveries d
      JOIN platform.mobile_notification_campaigns c ON c.id=d.campaign_id
      LEFT JOIN identity.users u ON u.id=d.user_id
      LEFT JOIN identity.student_profiles p ON p.user_id=d.user_id
      LEFT JOIN platform.mobile_push_devices dev ON dev.id=d.device_id
      WHERE d.user_id=${userId}::uuid
        AND COALESCE(d.is_test,false)=false
        AND d.status IN ('sent','opened')
      GROUP BY c.id
      ORDER BY MAX(d.sent_at) DESC NULLS LAST
      LIMIT 100
    `;
    res.json({notifications:rows.map(({audience,displayName,language,...row}) => {
      const alert = (audience as {storyAlert?:StoryAlert})?.storyAlert;
      return alert ? {...row,...storyMessage(alert,String(language),String(displayName ?? ""))} : row;
    })});
  }catch(error){
    console.error("Unable to list mobile notifications",error);
    res.status(500).json({error:"Unable to load notifications",code:"MOBILE_NOTIFICATION_LIST_FAILED"});
  }
});

router.post("/mobile/notifications/read-all",async(req,res)=>{
  try{
    const firebaseUid=req.user?.id??"";
    const userId=await canonicalUserId(firebaseUid);
    if(!userId)return void res.status(404).json({error:"Student profile not found.",code:"MOBILE_PUSH_PROFILE_NOT_FOUND"});
    const rows=await sqlClient`
      UPDATE platform.mobile_notification_deliveries
      SET read_at=COALESCE(read_at,now())
      WHERE user_id=${userId}::uuid
        AND COALESCE(is_test,false)=false
        AND status IN ('sent','opened')
        AND COALESCE(read_at,opened_at) IS NULL
      RETURNING id::text AS id
    `;
    res.json({read:true,deliveryCount:rows.length});
  }catch(error){console.error("Unable to mark notifications read",error);res.status(500).json({error:"Unable to mark notifications read",code:"MOBILE_NOTIFICATION_READ_ALL_FAILED"});}
});

router.post("/mobile/notifications/:campaignId/open",async(req,res)=>{
  try{
    const firebaseUid=req.user?.id??"";
    const userId=await canonicalUserId(firebaseUid);
    if(!userId)return void res.status(404).json({error:"Student profile not found.",code:"MOBILE_PUSH_PROFILE_NOT_FOUND"});
    const campaignId=text(req.params.campaignId,80);
    if(!/^[0-9a-f-]{36}$/i.test(campaignId))return void res.status(400).json({error:"Invalid campaign identifier.",code:"MOBILE_NOTIFICATION_ID_INVALID"});
    const rows=await sqlClient`
      UPDATE platform.mobile_notification_deliveries
      SET status='opened',opened_at=COALESCE(opened_at,now()),read_at=COALESCE(read_at,opened_at,now())
      WHERE campaign_id=${campaignId}::uuid
        AND user_id=${userId}::uuid
        AND COALESCE(is_test,false)=false
        AND status='sent'
      RETURNING id::text AS id
    `;
    res.json({opened:true,deliveryCount:rows.length});
  }catch(error){console.error("Unable to record notification open",error);res.status(500).json({error:"Unable to record notification open",code:"MOBILE_NOTIFICATION_OPEN_FAILED"});}
});

export default router;
