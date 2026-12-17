import { storyMessage, type StoryAlert } from "../shared/notification-copy";
import { prepareStoryAlert, publishedStories } from "../current-affairs/notification-stories";
import { randomUUID } from "node:crypto";
import { Router } from "express";

import { requireAdminPermission } from "../lib/admin-rbac";
import { sqlClient } from "../lib/db";
import { messaging } from "../lib/firebase-admin";
import { authenticate } from "../middlewares/auth";

const router=Router();
const DESTINATIONS=new Set(["exam","test_series","learn","page","url","none"]);
const STATUSES=new Set(["draft","scheduled","cancelled"]);

function text(value:unknown,max=1000){return typeof value==="string"?value.trim().slice(0,max):"";}
function dateOrNull(value:unknown):string|null{const raw=text(value,80);if(!raw)return null;const d=new Date(raw);return Number.isNaN(d.getTime())?null:d.toISOString();}
function stringList(value:unknown,maxItems=100):string[]{if(!Array.isArray(value))return[];return[...new Set(value.map(item=>text(item,100)).filter(Boolean))].slice(0,maxItems);}
function normalizeAudience(value:unknown){
  const raw=value&&typeof value==="object"&&!Array.isArray(value)?value as Record<string,unknown>:{};
  const languageCodes=stringList(raw.languageCodes,3).map(value=>value.toLowerCase()).filter(value=>["en","hi","pa"].includes(value));
  const examIds=stringList(raw.examIds,100).filter(value=>/^[0-9a-f-]{36}$/i.test(value));
  return{languageCodes,examIds};
}
function isHttpUrl(value:string){try{const parsed=new URL(value);return parsed.protocol==="https:"||parsed.protocol==="http:";}catch{return false;}}
async function normalize(input:unknown){
  const raw=input&&typeof input==="object"?input as Record<string,unknown>:{};
  const destinationType=text(raw.destinationType,40)||"none";
  const status=text(raw.status,40)||"draft";
  const audience=normalizeAudience(raw.audience);
  const requested = (raw.audience as {storyAlert?: unknown} | null)?.storyAlert;
  const storyAlert = requested == null ? undefined : await prepareStoryAlert(requested);
  const fallback = storyAlert && storyMessage(storyAlert, "en", "");
  return {
    title:fallback?.title ?? text(raw.title,120),
    body:fallback?.body ?? text(raw.body,500),
    imageUrl:text(raw.imageUrl,1000),
    destinationType:fallback?.destinationType ?? (DESTINATIONS.has(destinationType)?destinationType:"none"),
    destinationValue:fallback?.destinationValue ?? text(raw.destinationValue,1000),
    audience: storyAlert ? {...audience, storyAlert} : audience,
    status:STATUSES.has(status)?status:"draft",
    scheduledAt:dateOrNull(raw.scheduledAt),
  };
}
function validate(input:Awaited<ReturnType<typeof normalize>>){
  if(input.title.length<2)throw Object.assign(new Error("Notification title must contain at least 2 characters."),{statusCode:400,code:"MOBILE_NOTIFICATION_TITLE_INVALID"});
  if(input.body.length<2)throw Object.assign(new Error("Notification body must contain at least 2 characters."),{statusCode:400,code:"MOBILE_NOTIFICATION_BODY_INVALID"});
  if(input.status==="scheduled"&&!input.scheduledAt)throw Object.assign(new Error("Scheduled notifications require a date and time."),{statusCode:400,code:"MOBILE_NOTIFICATION_SCHEDULE_REQUIRED"});
  if(input.status==="scheduled"&&input.scheduledAt&&new Date(input.scheduledAt).getTime()<=Date.now())throw Object.assign(new Error("Scheduled notifications must use a future date and time. Use Send now for immediate delivery."),{statusCode:400,code:"MOBILE_NOTIFICATION_SCHEDULE_PAST"});
  if(["exam","test_series","page"].includes(input.destinationType)&&!input.destinationValue)throw Object.assign(new Error("This notification destination requires a selected target."),{statusCode:400,code:"MOBILE_NOTIFICATION_DESTINATION_REQUIRED"});
  if(input.destinationType==="url"&&!isHttpUrl(input.destinationValue))throw Object.assign(new Error("Notification URL destinations must use http:// or https://."),{statusCode:400,code:"MOBILE_NOTIFICATION_URL_INVALID"});
}

router.use(authenticate);

router.get("/published-stories", requireAdminPermission("content.taxonomy.read"), async (req,res) => {
  try {
    const stories = await publishedStories(String(req.query.date ?? ""));
    res.json({stories: stories.map(({id,title}) => ({id,title}))});
  } catch (error) {
    const problem = error as {statusCode?:number;message:string};
    res.status(problem.statusCode ?? 500).json({error:problem.statusCode ? problem.message : "Unable to load published stories."});
  }
});

router.get("/",requireAdminPermission("content.taxonomy.read"),async(_req,res)=>{
  try{
    const [campaigns,deviceRows,exams,testSeries]=await Promise.all([
      sqlClient`
        SELECT
          c.id::text AS id,c.title,c.body,c.image_url AS "imageUrl",
          c.destination_type AS "destinationType",c.destination_value AS "destinationValue",
          c.audience,c.status,c.scheduled_at AS "scheduledAt",c.sent_at AS "sentAt",
          c.created_at AS "createdAt",c.updated_at AS "updatedAt",
          COUNT(d.id) FILTER (WHERE COALESCE(d.is_test,false)=false)::int AS "deliveryCount",
          COUNT(d.id) FILTER (WHERE COALESCE(d.is_test,false)=false AND d.status IN ('sent','opened'))::int AS "sentCount",
          COUNT(d.id) FILTER (WHERE COALESCE(d.is_test,false)=false AND d.status='failed')::int AS "failedCount",
          COUNT(DISTINCT d.user_id) FILTER (WHERE COALESCE(d.is_test,false)=false AND d.status='opened')::int AS "openedCount",
          COUNT(DISTINCT d.user_id) FILTER (WHERE COALESCE(d.is_test,false)=false AND d.status IN ('sent','opened'))::int AS "deliveredUsers"
        FROM platform.mobile_notification_campaigns c
        LEFT JOIN platform.mobile_notification_deliveries d ON d.campaign_id=c.id
        GROUP BY c.id
        ORDER BY COALESCE(c.scheduled_at,c.created_at) DESC
        LIMIT 250
      `,
      sqlClient`
        SELECT
          COUNT(*) FILTER (WHERE is_active)::int AS "activeDevices",
          COUNT(DISTINCT user_id) FILTER (WHERE is_active)::int AS "reachableUsers"
        FROM platform.mobile_push_devices
      `,
      sqlClient`
        SELECT e.id::text AS id,e.code,e.name,f.name AS "familyName"
        FROM catalog.exams e
        JOIN catalog.exam_families f ON f.id=e.family_id
        WHERE e.is_active=true AND f.is_active=true
        ORDER BY f.name,e.name
        LIMIT 500
      `,
      sqlClient`
        SELECT s.id::text AS id,s.code,s.name,e.name AS "examName"
        FROM assessment.test_series s
        JOIN catalog.exam_versions ev ON ev.id=s.exam_version_id
        JOIN catalog.exams e ON e.id=ev.exam_id
        WHERE s.deleted_at IS NULL
        ORDER BY s.updated_at DESC,s.name
        LIMIT 500
      `
    ]);
    const deviceSummary=deviceRows[0]??{activeDevices:0,reachableUsers:0};
    res.json({campaigns,deviceSummary,catalog:{exams,testSeries},generatedAt:new Date().toISOString()});
  }catch(error){
    console.error("Unable to load mobile notifications",error);
    res.status(500).json({error:"Unable to load mobile notifications",code:"MOBILE_NOTIFICATIONS_LOAD_FAILED"});
  }
});

router.post("/",requireAdminPermission("content.taxonomy.manage"),async(req,res)=>{
  try{
    const input=await normalize(req.body);validate(input);const id=randomUUID();const actor=req.adminSession!.user.id;
    await sqlClient.begin(async tx=>{
      await tx`
        INSERT INTO platform.mobile_notification_campaigns (
          id,title,body,image_url,destination_type,destination_value,audience,status,scheduled_at,created_by,updated_by
        ) VALUES (
          ${id}::uuid,${input.title},${input.body},${input.imageUrl},${input.destinationType},${input.destinationValue},
          ${tx.json(input.audience)},${input.status},${input.scheduledAt}::timestamptz,${actor}::uuid,${actor}::uuid
        )
      `;
      await tx`INSERT INTO platform.audit_events (id,actor_type,actor_user_id,action_key,entity_type,entity_id,summary,reason,metadata)
        VALUES (${randomUUID()}::uuid,'user'::audit_actor_type,${actor}::uuid,'mobile.notification.created','mobile_notification_campaign',${id}::uuid,'Created mobile notification campaign','Admin created a mobile push campaign',${tx.json({title:input.title,status:input.status,scheduledAt:input.scheduledAt,audience:input.audience})})`;
    });
    res.status(201).json({id});
  }catch(error){const typed=error as {statusCode?:number;code?:string;message?:string};res.status(typed.statusCode??500).json({error:typed.message??"Unable to create notification",code:typed.code??"MOBILE_NOTIFICATION_CREATE_FAILED"});}
});

router.put("/:id",requireAdminPermission("content.taxonomy.manage"),async(req,res)=>{
  try{
    const id=text(req.params.id,80);if(!/^[0-9a-f-]{36}$/i.test(id))return void res.status(400).json({error:"Invalid notification identifier",code:"MOBILE_NOTIFICATION_ID_INVALID"});
    const input=await normalize(req.body);validate(input);const actor=req.adminSession!.user.id;
    const rows=await sqlClient`
      UPDATE platform.mobile_notification_campaigns SET
        title=${input.title},body=${input.body},image_url=${input.imageUrl},
        destination_type=${input.destinationType},destination_value=${input.destinationValue},
        audience=${sqlClient.json(input.audience)},status=${input.status},scheduled_at=${input.scheduledAt}::timestamptz,
        updated_by=${actor}::uuid,updated_at=now()
      WHERE id=${id}::uuid AND status IN ('draft','scheduled','cancelled')
      RETURNING id::text AS id
    `;
    if(rows.length===0)return void res.status(409).json({error:"Only draft, scheduled or cancelled campaigns can be edited.",code:"MOBILE_NOTIFICATION_IMMUTABLE_AFTER_SEND"});
    await sqlClient`INSERT INTO platform.audit_events (id,actor_type,actor_user_id,action_key,entity_type,entity_id,summary,reason,metadata)
      VALUES (${randomUUID()}::uuid,'user'::audit_actor_type,${actor}::uuid,'mobile.notification.updated','mobile_notification_campaign',${id}::uuid,'Updated mobile notification campaign','Admin updated a mobile push campaign',${sqlClient.json({title:input.title,status:input.status,scheduledAt:input.scheduledAt})})`;
    res.json({id});
  }catch(error){const typed=error as {statusCode?:number;code?:string;message?:string};res.status(typed.statusCode??500).json({error:typed.message??"Unable to update notification",code:typed.code??"MOBILE_NOTIFICATION_UPDATE_FAILED"});}
});

router.post("/:id/send-test-to-my-device",requireAdminPermission("content.taxonomy.manage"),async(req,res)=>{
  const id=text(req.params.id,80);if(!/^[0-9a-f-]{36}$/i.test(id))return void res.status(400).json({error:"Invalid notification identifier",code:"MOBILE_NOTIFICATION_ID_INVALID"});
  try{
    if(!messaging)return void res.status(503).json({error:"Push provider is not configured.",code:"MOBILE_NOTIFICATION_PROVIDER_UNAVAILABLE"});
    const firebaseUid=req.user?.id??"";
    const actor=req.adminSession!.user.id;
    const campaigns=await sqlClient`
      SELECT id::text AS id,title,body,audience,image_url AS "imageUrl",destination_type AS "destinationType",destination_value AS "destinationValue"
      FROM platform.mobile_notification_campaigns
      WHERE id=${id}::uuid
      LIMIT 1
    `;
    const campaign=campaigns[0];
    if(!campaign)return void res.status(404).json({error:"Notification campaign not found.",code:"MOBILE_NOTIFICATION_NOT_FOUND"});
    const devices=await sqlClient`
      SELECT d.id::text AS id,d.user_id::text AS "userId",d.token,u.display_name AS name,
        coalesce(nullif(p.preferred_language_code,''),d.locale,'en') AS language
      FROM platform.mobile_push_devices d
      LEFT JOIN identity.users u ON u.id=d.user_id
      LEFT JOIN identity.student_profiles p ON p.user_id=d.user_id
      WHERE d.is_active=true AND d.firebase_uid=${firebaseUid}
      ORDER BY d.updated_at DESC
      LIMIT 1
    `;
    const device=devices[0];
    if(!device)return void res.status(404).json({error:"No active mobile device is registered to this administrator account. Open the mobile app while signed in with the same account and try again.",code:"MOBILE_NOTIFICATION_TEST_DEVICE_NOT_FOUND"});
    try{
      const alert = (campaign.audience as {storyAlert?:StoryAlert})?.storyAlert;
      const message = alert ? storyMessage(alert, String(device.language), String(device.name ?? "")) : campaign;
      const messageId=await messaging.send({
        token:String(device.token),
        notification:{
          title:String(message.title),
          body:String(message.body),
          ...(campaign.imageUrl?{imageUrl:String(campaign.imageUrl)}:{}),
        },
        data:{
          campaignId:id,
          destinationType:String(message.destinationType??"none"),
          destinationValue:String(message.destinationValue??""),
          imageUrl:String(campaign.imageUrl??""),
          isTest:"true",
        },
        android:{priority:"high"},
      });
      await sqlClient.begin(async tx=>{
        await tx`
          INSERT INTO platform.mobile_notification_deliveries
            (id,campaign_id,user_id,device_id,provider,provider_message_id,status,sent_at,created_at,is_test)
          VALUES
            (${randomUUID()}::uuid,${id}::uuid,${String(device.userId)}::uuid,${String(device.id)}::uuid,'fcm',${messageId},'sent',now(),now(),true)
        `;
        await tx`INSERT INTO platform.audit_events (id,actor_type,actor_user_id,action_key,entity_type,entity_id,summary,reason,metadata)
          VALUES (${randomUUID()}::uuid,'user'::audit_actor_type,${actor}::uuid,'mobile.notification.test_sent','mobile_notification_campaign',${id}::uuid,'Sent mobile notification test to administrator device','Admin requested a single-account test push',${tx.json({firebaseUid,deviceId:String(device.id)})})`;
      });
      res.json({id,status:"sent",test:true,deviceCount:1});
    }catch(error){
      const code=error&&typeof error==="object"&&"code" in error?String((error as {code?:unknown}).code??""):"";
      if(["messaging/registration-token-not-registered","messaging/invalid-registration-token"].includes(code)){
        await sqlClient`UPDATE platform.mobile_push_devices SET is_active=false,updated_at=now() WHERE id=${String(device.id)}::uuid`;
      }
      throw error;
    }
  }catch(error){
    console.error("Unable to send notification test",error);
    res.status(500).json({error:"Unable to send test notification",code:"MOBILE_NOTIFICATION_TEST_SEND_FAILED"});
  }
});

router.post("/:id/send-now",requireAdminPermission("content.taxonomy.manage"),async(req,res)=>{
  const id=text(req.params.id,80);if(!/^[0-9a-f-]{36}$/i.test(id))return void res.status(400).json({error:"Invalid notification identifier",code:"MOBILE_NOTIFICATION_ID_INVALID"});
  try{
    const actor=req.adminSession!.user.id;
    const rows=await sqlClient`
      UPDATE platform.mobile_notification_campaigns
      SET status='scheduled',scheduled_at=now(),updated_by=${actor}::uuid,updated_at=now()
      WHERE id=${id}::uuid AND status IN ('draft','scheduled','cancelled')
      RETURNING id::text AS id
    `;
    if(rows.length===0)return void res.status(409).json({error:"This notification can no longer be sent.",code:"MOBILE_NOTIFICATION_SEND_BLOCKED"});
    await sqlClient`INSERT INTO platform.audit_events (id,actor_type,actor_user_id,action_key,entity_type,entity_id,summary,reason,metadata)
      VALUES (${randomUUID()}::uuid,'user'::audit_actor_type,${actor}::uuid,'mobile.notification.send_requested','mobile_notification_campaign',${id}::uuid,'Requested immediate mobile notification delivery','Admin requested Send now for a mobile push campaign','{}'::jsonb)`;
    res.json({id,status:"scheduled"});
  }catch(error){console.error("Unable to queue notification",error);res.status(500).json({error:"Unable to queue notification",code:"MOBILE_NOTIFICATION_SEND_FAILED"});}
});

router.post("/:id/cancel",requireAdminPermission("content.taxonomy.manage"),async(req,res)=>{
  const id=text(req.params.id,80);if(!/^[0-9a-f-]{36}$/i.test(id))return void res.status(400).json({error:"Invalid notification identifier",code:"MOBILE_NOTIFICATION_ID_INVALID"});
  try{
    const actor=req.adminSession!.user.id;
    const rows=await sqlClient`UPDATE platform.mobile_notification_campaigns SET status='cancelled',updated_by=${actor}::uuid,updated_at=now() WHERE id=${id}::uuid AND status IN ('draft','scheduled') RETURNING id::text AS id`;
    if(rows.length===0)return void res.status(409).json({error:"This notification can no longer be cancelled.",code:"MOBILE_NOTIFICATION_CANCEL_BLOCKED"});
    res.json({id,status:"cancelled"});
  }catch(error){console.error("Unable to cancel notification",error);res.status(500).json({error:"Unable to cancel notification",code:"MOBILE_NOTIFICATION_CANCEL_FAILED"});}
});

export default router;
