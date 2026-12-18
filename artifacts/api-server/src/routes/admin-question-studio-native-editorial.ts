import { Router } from "express";
import type { TransactionSql } from "postgres";
import { assertGroupedSourceState, matchesGroupedApprovalLanguages } from "../question-studio/grouped-approval";
import { sqlClient } from "../lib/db";
import { requireAdminPermission } from "../lib/admin-rbac";

import { evaluateTranslationQuality, type TranslationOptionInput } from "../lib/admin-translation-operations";
import { hasNativeReplaySeed, supportsExactNativeReplay, readPersistedNativeSnapshot, readRevisedNativeSnapshot, nativeSourceQuestion } from "../question-studio/persisted-native-review-format";

/** Two-person rule exception for small teams. Empty by default: nobody may approve or
 * promote their own manual Hindi/Punjabi edit. Set EXAMTREE_NATIVE_SELF_REVIEW_USER_IDS
 * to a comma-separated list of admin user ids to allow those accounts to review
 * their own edits. Every such approval is recorded in the audit event. */
function selfReviewPermitted(userId: string | undefined): boolean {
  const allowed = (process.env.EXAMTREE_NATIVE_SELF_REVIEW_USER_IDS ?? "")
    .split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
  return Boolean(userId) && allowed.includes(String(userId).toLowerCase());
}

const router = Router();
// Separate opt-in from the existing read-only native preview. Schema migration
// must be verified before enabling editorial persistence in a candidate.
router.use((req,res,next)=>{
  // This router is mounted beside other Question Studio routes. Do not gate
  // normal generation, queue reads or the existing native preview.
  if (!req.path.includes("/native-editorial")) { next();return; }
  if(process.env.EXAMTREE_NATIVE_EDITORIAL_ENABLED!=="true"){
    res.status(404).json({code:"NATIVE_EDITORIAL_NOT_ENABLED"});return;
  }
  next();
});
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
type Locale = "hi" | "pa";
function text(value: unknown): string { return typeof value === "string" ? value.trim() : ""; }
function validQuestion(value: unknown): value is {stem:string;explanation:string;options:string[];correctIndex:number} {
  if (!value || typeof value !== "object") return false;
  const q=value as Record<string,unknown>;
  return typeof q.stem==="string" && q.stem.trim().length>0 && q.stem.length<=12000 &&
    typeof q.explanation==="string" && q.explanation.trim().length>0 && q.explanation.length<=30000 &&
    Array.isArray(q.options) && q.options.length>=2 && q.options.length<=8 &&
    q.options.every(o=>typeof o==="string" && o.trim() && o.length<=4000) &&
    new Set(q.options.map(o=>(o as string).trim())).size===q.options.length &&
    Number.isInteger(q.correctIndex) && (q.correctIndex as number)>=0 &&
    (q.correctIndex as number)<q.options.length;
}
async function sourceFor(itemId: string, expectedVersion: number) {
  const rows=await sqlClient`
    SELECT i.current_version_number AS "version",i.status::text AS status,
           v.id::text AS "sourceVersionId",v.payload
    FROM content.generation_run_items i
    JOIN content.generation_item_versions v ON v.generation_item_id=i.id
      AND v.version_number=i.current_version_number
    WHERE i.id=${itemId}::uuid LIMIT 1`;
  const row=rows[0];
  if (!row) return {code:"NATIVE_EDITORIAL_ITEM_NOT_FOUND",http:404} as const;
  if (Number(row.version)!==expectedVersion)
    return {code:"NATIVE_EDITORIAL_SOURCE_CHANGED",http:409} as const;
  if (String(row.status)==="rejected")
    return {code:"NATIVE_EDITORIAL_SOURCE_REJECTED",http:409} as const;
  const payload=row.payload as Record<string,unknown>;
  const source=nativeSourceQuestion(payload);
  if (payload.language!=="en" || !validQuestion(source) ||
    !hasNativeReplaySeed(payload) || !text(payload.packageId) ||
    !text(payload.canonicalProblemId||payload.selectedCpId||payload.cpId) ||
    !text(payload.questionLanguageId||payload.qlId))
      return {code:"NATIVE_EDITORIAL_SOURCE_NOT_ELIGIBLE",http:422} as const;
  // A generator-verified immutable snapshot is bound to a sha256 fingerprint
  // of the original English question. Editing or replacing the source
  // invalidates the snapshot, forcing the existing exact native parity check.
  if(!readPersistedNativeSnapshot(payload) && !readRevisedNativeSnapshot(payload)){
    const {nativeLocalizedQuestion,assertNativeEnglishSourceParity}=await import("../question-studio/native-linked-localization");
    try {assertNativeEnglishSourceParity(source,await nativeLocalizedQuestion(payload,"en"));}
    catch {
      // A human-revised English question can still have independently
      // authored translations, but only after English was reapproved.
      // It must never inherit generated locale snapshots from an older source.
      if(Number(row.version)<=1)
        return {code:"NATIVE_EDITORIAL_SOURCE_PARITY_FAILED",http:409} as const;
    }
  }
  return {row,source,payload,sourceVersionId:String(row.sourceVersionId)};
}
const itemPath="/items/:itemId/native-editorial";
router.get(itemPath,requireAdminPermission("content.generation.read"),async(req,res)=>{
  res.setHeader("Cache-Control","private, no-store");
  const id=text(req.params.itemId),version=Number(req.query.version);
  if (!UUID.test(id)||!Number.isInteger(version)||version<1) {res.status(400).json({code:"NATIVE_EDITORIAL_INVALID_REQUEST"});return;}
  try {
    // Listing saved editorial drafts is a lightweight database read. Generator
    // parity remains mandatory for every mutation in sourceFor(), while the
    // separate native preview endpoint verifies generated language content.
    const versions=await sqlClient`
      SELECT i.current_version_number AS version,i.status::text AS status,
        v.id::text AS "sourceVersionId",v.payload->>'language' AS language
      FROM content.generation_run_items i
      JOIN content.generation_item_versions v ON v.generation_item_id=i.id
        AND v.version_number=i.current_version_number
      WHERE i.id=${id}::uuid LIMIT 1`;
    const result=versions[0];
    if(!result){res.status(404).json({code:"NATIVE_EDITORIAL_ITEM_NOT_FOUND"});return;}
    if(Number(result.version)!==version){res.status(409).json({code:"NATIVE_EDITORIAL_SOURCE_CHANGED"});return;}
    if(result.status==="rejected"||result.language!=="en"){
      res.status(422).json({code:"NATIVE_EDITORIAL_SOURCE_NOT_ELIGIBLE"});return;
    }
    const rows=await sqlClient`
      SELECT language_code AS language,stem,explanation,options,correct_index AS "correctIndex",
             status,revision,change_reason AS "changeReason",
             updated_at AS "updatedAt",reviewed_at AS "reviewedAt"
      FROM content.question_studio_native_locales
      WHERE source_generation_version_id=${String(result.sourceVersionId)}::uuid
      ORDER BY language_code`;
    res.json({itemId:id,version,locales:rows});
  }catch(error){
    console.error("Native editorial read failed",error instanceof Error?error.message:"unknown");
    res.status(500).json({code:"NATIVE_EDITORIAL_UNAVAILABLE"});
  }
});
router.put(itemPath+"/:language",requireAdminPermission("content.generation.review"),async(req,res)=>{
  res.setHeader("Cache-Control","private, no-store");
  const itemId=text(req.params.itemId),language=text(req.params.language) as Locale;
  const body=req.body as Record<string,unknown>|undefined;
  const version=Number(body?.expectedVersion),revision=Number(body?.expectedRevision),reason=text(body?.changeReason);
  const userId=req.adminSession?.user.id;
  if (!userId){res.status(403).json({code:"NATIVE_EDITORIAL_ADMIN_REQUIRED"});return;}
  if (!UUID.test(itemId)||!["hi","pa"].includes(language)||!Number.isInteger(version)||version<1||
      !Number.isInteger(revision)||revision<0||reason.length<8||reason.length>2000||
      !validQuestion(body?.question)) {
    res.status(400).json({code:"NATIVE_EDITORIAL_INVALID_DRAFT"});return;
  }
  const question=body!.question as {stem:string;explanation:string;options:string[];correctIndex:number};
  try {
    const result=await sourceFor(itemId,version);
    if('code' in result){res.status(result.http).json({code:result.code});return;}
    if (question.correctIndex!==result.source.correctIndex || question.options.length!==result.source.options.length) {
      res.status(422).json({code:"NATIVE_EDITORIAL_ANSWER_MAPPING_CHANGED"});return;
    }
    // Never silently link an unsupported language, even if a draft exists.
    const {listQuestionStudioPackages}=await import("../question-studio/engine-registry");
    const pkg=listQuestionStudioPackages().find(p=>p.enabled && p.packageId===result.payload.packageId);
    if(!pkg?.supportedLanguages.includes(language)){res.status(422).json({code:"NATIVE_EDITORIAL_LANGUAGE_UNSUPPORTED"});return;}
    // Exact source is verified above. A manually edited locale is always a draft,
    // and must receive a new explicit human decision after each edit.
    const saved=await sqlClient.begin(async tx=>{
      const sourceLock=await tx`SELECT current_version_number AS version
        FROM content.generation_run_items WHERE id=${itemId}::uuid FOR UPDATE`;
      if(Number(sourceLock[0]?.version)!==version) return null;
      const rows=await tx`
        SELECT id::text AS id, revision FROM content.question_studio_native_locales
        WHERE source_generation_version_id=${result.sourceVersionId}::uuid AND language_code=${language} FOR UPDATE`;
      const old=rows[0];
      if ((old?Number(old.revision):0)!==revision) return null;
      const records=old ? await tx`
        UPDATE content.question_studio_native_locales
        SET stem=${question.stem.trim()},explanation=${question.explanation.trim()},
            options=${tx.json(question.options.map(o=>o.trim()))},
            correct_index=${question.correctIndex},status='draft',revision=revision+1,
            change_reason=${reason},editor_user_id=${userId}::uuid,
            reviewer_user_id=NULL,reviewed_at=NULL,updated_at=now()
        WHERE id=${old.id}::uuid RETURNING id::text AS id,revision`
      : await tx`
        INSERT INTO content.question_studio_native_locales
          (source_generation_version_id,language_code,stem,explanation,options,correct_index,change_reason,editor_user_id)
        VALUES (${result.sourceVersionId}::uuid,${language},${question.stem.trim()},
          ${question.explanation.trim()},${tx.json(question.options.map(o=>o.trim()))},
          ${question.correctIndex},${reason},${userId}::uuid)
        ON CONFLICT (source_generation_version_id,language_code) DO NOTHING
        RETURNING id::text AS id,revision`;
      if (!records.length) return null;
      const next=records[0]!;
      await tx`INSERT INTO content.question_studio_native_locale_events
        (native_locale_id,revision,action,actor_user_id,reason,snapshot)
        VALUES (${next.id}::uuid,${next.revision},'save_draft',${userId}::uuid,${reason},
          ${tx.json({language,stem:question.stem,explanation:question.explanation,options:question.options,correctIndex:question.correctIndex})})`;
      return {language,revision:Number(next.revision),status:"draft"};
    });
    if(!saved){res.status(409).json({code:"NATIVE_EDITORIAL_REVISION_CHANGED"});return;}
    res.json(saved);
  } catch(error) {
    console.error("Native editorial save failed",error instanceof Error?error.message:"unknown");
    res.status(500).json({code:"NATIVE_EDITORIAL_SAVE_UNAVAILABLE"});
  }
});
router.post(itemPath+"/:language/decision",requireAdminPermission("content.generation.review"),async(req,res)=>{
  res.setHeader("Cache-Control","private, no-store");
  const itemId=text(req.params.itemId),language=text(req.params.language);
  const body=req.body as Record<string,unknown>|undefined;
  const version=Number(body?.expectedVersion),revision=Number(body?.expectedRevision);
  const decision=text(body?.decision),reason=text(body?.reason),userId=req.adminSession?.user.id;
  if(!userId||!UUID.test(itemId)||!["hi","pa"].includes(language)||!["approved","needs_fix"].includes(decision)||
     !Number.isInteger(version)||version<1||!Number.isInteger(revision)||revision<1||
     reason.length<8||reason.length>2000){
    res.status(400).json({code:"NATIVE_EDITORIAL_INVALID_DECISION"});return;
  }
  try {
    const result=await sourceFor(itemId,version);
    if('code' in result){res.status(result.http).json({code:result.code});return;}
    const {listQuestionStudioPackages}=await import("../question-studio/engine-registry");
    const pkg=listQuestionStudioPackages().find(p=>p.enabled && p.packageId===result.payload.packageId);
    if(!pkg?.supportedLanguages.includes(language)){
      res.status(422).json({code:"NATIVE_EDITORIAL_LANGUAGE_UNSUPPORTED"});return;
    }
    const updated=await sqlClient.begin(async tx=>{
      const sourceLock=await tx`SELECT current_version_number AS version,status::text AS status
        FROM content.generation_run_items WHERE id=${itemId}::uuid FOR UPDATE`;
      if(Number(sourceLock[0]?.version)!==version) return null;
      if(decision==="approved" && sourceLock[0]?.status!=="approved") return "english_first";
      const rows=await tx`
        SELECT id::text AS id,revision,stem,explanation,options,correct_index AS "correctIndex"
        FROM content.question_studio_native_locales
        WHERE source_generation_version_id=${result.sourceVersionId}::uuid AND language_code=${language} FOR UPDATE`;
      const old=rows[0];
      if(!old||Number(old.revision)!==revision) return null;
      const editorRows=await tx`SELECT editor_user_id::text AS "editorUserId"
        FROM content.question_studio_native_locales WHERE id=${old.id}::uuid`;
      if(decision==="approved" && String(editorRows[0]?.editorUserId)===userId) return "self_approval_blocked";
      const q={stem:old.stem,explanation:old.explanation,options:old.options,correctIndex:Number(old.correctIndex)};
      if(!validQuestion(q)||q.correctIndex!==result.source.correctIndex||
         q.options.length!==result.source.options.length) return null;
      if(decision==="approved"){
        const asOptions=(values:string[]):TranslationOptionInput[]=>values.map((value,index)=>({
          key:String.fromCharCode(65+index),text:value,sortOrder:index+1,
        }));
        const quality=evaluateTranslationQuality({
          allowIndependentExplanation: true,
          source:{stem:result.source.stem,explanation:result.source.explanation,
            options:asOptions(result.source.options)},
          target:{stem:q.stem,explanation:q.explanation,options:asOptions(q.options)},
          languageCode:language,
        });
        if(!quality.approvable) return "quality_blocked";
      }
      // Never conflate editorial approval with a published translation.
      const next=await tx`
        UPDATE content.question_studio_native_locales
        SET status=${decision},revision=revision+1,reviewer_user_id=${userId}::uuid,
            reviewed_at=now(),updated_at=now()
        WHERE id=${old.id}::uuid
        RETURNING revision`;
      await tx`INSERT INTO content.question_studio_native_locale_events
        (native_locale_id,revision,action,actor_user_id,reason,snapshot)
        VALUES(${old.id}::uuid,${next[0]!.revision},
          ${decision==="approved"?"approve":"needs_fix"},${userId}::uuid,${reason},
          ${tx.json({language,...q,status:decision})})`;
      return {language,status:decision,revision:Number(next[0]!.revision)};
    });
    if(updated==="english_first"){res.status(409).json({code:"NATIVE_APPROVE_ENGLISH_FIRST"});return;}
    if(updated==="quality_blocked"){res.status(409).json({code:"NATIVE_EDITORIAL_QUALITY_BLOCKED"});return;}
    if(updated==="self_approval_blocked"){res.status(409).json({code:"NATIVE_EDITORIAL_SELF_APPROVAL_BLOCKED"});return;}
    if(!updated){res.status(409).json({code:"NATIVE_EDITORIAL_REVISION_OR_CONTENT_CHANGED"});return;}
    res.json(updated);
  }catch(error){
    console.error("Native editorial decision failed",error instanceof Error?error.message:"unknown");
    res.status(500).json({code:"NATIVE_EDITORIAL_DECISION_UNAVAILABLE"});
  }
});


function abortNativeReview(code:string, details?:unknown,http=409):never {
  throw Object.assign(new Error(code),{nativeReviewCode:code,nativeReviewDetails:details,nativeReviewHttp:http});
}

/** One atomic editorial decision across any subset of generated languages.
 * English is approved first using the existing canonical Question Studio flow.
 * Generated (not human-edited) variants may be approved without an extra Save
 * click, but human edits retain the independent-reviewer rule.
 */
router.post(itemPath+"/approve-languages",requireAdminPermission("content.generation.review"),async(req,res)=>{
  res.setHeader("Cache-Control","private, no-store");
  const itemId=text(req.params.itemId);
  const body=req.body as Record<string,unknown>|undefined;
  const version=Number(body?.expectedVersion),reason=text(body?.reason);
  const actor=req.adminSession?.user.id;
  const selected=body?.languages;
  const revisions=(body?.revisions??{}) as Record<string,unknown>;
  if(!actor||!UUID.test(itemId)||!Number.isInteger(version)||version<1||
    !Array.isArray(selected)||selected.length<1||selected.length>2||
    new Set(selected).size!==selected.length||
    !selected.every(x=>x==="hi"||x==="pa")||reason.length<8||reason.length>2000||
    !selected.every(x=>Number.isInteger(revisions[x])&&Number(revisions[x])>=0)){
    res.status(400).json({code:"NATIVE_APPROVE_INVALID_REQUEST"});return;
  }
  try {
    res.json(await approveNativeLanguages(itemId, version, reason, actor, selected, revisions));
  }catch(error){
    if(error && typeof error==="object" && "nativeReviewCode" in error){
      const code=String(error.nativeReviewCode);
      const details="nativeReviewDetails" in error?error.nativeReviewDetails:null;
      const http="nativeReviewHttp" in error ? Number(error.nativeReviewHttp) : 409;
      const payload=code==="NATIVE_APPROVE_GENERATION_BLOCKED"
        ? {code, ...(details as {language: Locale})}
        : http===409 ? {code,details:details??null} : {code};
      res.status(http).json(payload);return;
    }
    console.error("Native grouped approval failed",error instanceof Error?error.message:"unknown");
    res.status(500).json({code:"NATIVE_APPROVE_UNAVAILABLE"});
  }
});
export async function approveNativeLanguages(
  itemId:string, version:number, reason:string, actor:string, selected:Locale[],
  revisions?:Record<string,unknown>,
  grouped?: { expectedStatus: "unreviewed" | "approved"; approve: (tx: TransactionSql) => Promise<void> },
) {
  const result=await sourceFor(itemId,version);
  if("code" in result) abortNativeReview(result.code,undefined,result.http);
  const {listQuestionStudioPackages}=await import("../question-studio/engine-registry");
  const pkg=listQuestionStudioPackages().find(p=>p.enabled && p.packageId===result.payload.packageId);
  if(!pkg||!selected.every(x=>pkg.supportedLanguages.includes(x))){
    abortNativeReview("NATIVE_APPROVE_UNSUPPORTED_LANGUAGE",undefined,422);
  }
  // A persisted generator-verified snapshot avoids any expensive work.
  // Legacy questions are reconstructed once on demand using the same
  // immutable CP/QL/seed. No machine translation or alternate question.
  const embedded=readPersistedNativeSnapshot(result.payload) ?? readRevisedNativeSnapshot(result.payload);
  const revisedSource=!readPersistedNativeSnapshot(result.payload) && Boolean(embedded);
  const precomputed:Record<string,{stem:string;explanation:string;options:string[];correctIndex:number}>={};
  const existingRows=await sqlClient`
    SELECT language_code AS language, revision, status
    FROM content.question_studio_native_locales
    WHERE source_generation_version_id=${result.sourceVersionId}::uuid`;
  const savedEdit = !revisions && existingRows.find(row=>selected.includes(row.language as Locale) && row.status!=="approved");
  if (savedEdit) abortNativeReview("NATIVE_APPROVE_SAVED_EDIT_REQUIRES_REVIEW",{language:savedEdit.language});
  const expectedRevisions=revisions ?? Object.fromEntries(existingRows.map(row=>[String(row.language),Number(row.revision)]));
  const hasSaved=new Set(existingRows.map(row=>String(row.language)));
  for(const language of selected as ("hi"|"pa")[]){
    // Manually edited drafts already carry their content in Neon. Do not
    // call an old native engine when English was deliberately revised.
    if(hasSaved.has(language))continue;
    const v=embedded?.variants.find(v=>v.language===language);
    if(v?.status==="verified"){
      precomputed[language]={stem:v.stem,explanation:v.explanation,options:v.options,correctIndex:v.correctIndex};
    }else if(!embedded || (v?.status==="blocked" && supportsExactNativeReplay(result.payload.packageId))){
      const {nativeLocalizedQuestion,assertNativeEnglishSourceParity,assertNativeLocalizedAnswerParity}=await import("../question-studio/native-linked-localization");
      try {
        if (embedded) assertNativeEnglishSourceParity(result.source, await nativeLocalizedQuestion(result.payload,"en"));
        const native=await nativeLocalizedQuestion(result.payload,language);
        assertNativeLocalizedAnswerParity(result.source,native);
        precomputed[language]=native;
      }catch {
        abortNativeReview("NATIVE_APPROVE_GENERATION_BLOCKED",{language});
      }
    }
  }
  const asOptions=(values:string[]):TranslationOptionInput[]=>values.map((value,index)=>({
    key:String.fromCharCode(65+index),text:value,sortOrder:index+1,
  }));
  return sqlClient.begin(async tx=>{
    const sourceRows=await tx`
      SELECT i.current_version_number AS version,i.status::text AS status,
        v.id::text AS "sourceVersionId", r.status::text AS "runStatus", r.request_snapshot->'languages' AS "requestedLanguages"
      FROM content.generation_run_items i
      JOIN content.generation_item_versions v ON v.generation_item_id=i.id
        AND v.version_number=i.current_version_number
      JOIN content.generation_runs r ON r.id=i.generation_run_id
      WHERE i.id=${itemId}::uuid FOR UPDATE OF i`;
    const src=sourceRows[0];
    if(!src||Number(src.version)!==version||src.sourceVersionId!==result.sourceVersionId)
      abortNativeReview("NATIVE_APPROVE_SOURCE_CHANGED");
    if(grouped){
      const sourceError=assertGroupedSourceState(src.status,src.runStatus,grouped.expectedStatus);
      if(sourceError) abortNativeReview(sourceError);
      if(!matchesGroupedApprovalLanguages(selected,src.requestedLanguages ?? embedded?.variants.map(variant=>variant.language),pkg.supportedLanguages))
        abortNativeReview("NATIVE_APPROVE_GROUP_LANGUAGES_CHANGED");
      // Use the normal English approval, including manual-bank-only routing,
      // under the same lock and transaction as the native draft decisions.
      // Any failure below rolls back this exact question in every language.
      if(src.status!=="approved") await grouped.approve(tx);
    }else if(src.status!=="approved"){
      abortNativeReview("NATIVE_APPROVE_ENGLISH_FIRST");
    }
    const outcome:Array<{language:string;status:string;revision:number}>=[];
    for(const language of selected as ("hi"|"pa")[]){
      const rows=await tx`
        SELECT id::text AS id,revision,status,stem,explanation,options,
               correct_index AS "correctIndex",editor_user_id::text AS "editorUserId"
        FROM content.question_studio_native_locales
        WHERE source_generation_version_id=${result.sourceVersionId}::uuid
          AND language_code=${language} FOR UPDATE`;
      const old=rows[0];
      const expected=Number(expectedRevisions[language] ?? 0);
      if((old?Number(old.revision):0)!==expected)
        abortNativeReview("NATIVE_APPROVE_REVISION_CHANGED");
      if(old?.status==="approved"){
        outcome.push({language,status:"approved",revision:Number(old.revision)});
        continue;
      }
      if(old?.status==="needs_fix")
        abortNativeReview("NATIVE_APPROVE_FIX_REQUIRED",{language});
      const q=old?{stem:String(old.stem),explanation:String(old.explanation),
        options:old.options as string[],correctIndex:Number(old.correctIndex)}
        :precomputed[language];
      if(!q||!validQuestion(q)||(!revisedSource&&(q.correctIndex!==result.source.correctIndex||
         q.options.length!==result.source.options.length)))
        abortNativeReview("NATIVE_APPROVE_ANSWER_MAPPING_CHANGED",{language});
      const quality=evaluateTranslationQuality({
        allowIndependentExplanation: true,
        source:{stem:result.source.stem,explanation:result.source.explanation,
          options:asOptions(result.source.options)},
        target:{stem:q.stem,explanation:q.explanation,options:asOptions(q.options)},
        languageCode:language,
      });
      if(!quality.approvable)abortNativeReview("NATIVE_APPROVE_QUALITY_BLOCKED",{
        language,issues:quality.issues.filter(issue=>issue.severity==="error").map(issue=>({
          code:issue.code,field:issue.field,message:issue.message,
        })),
      });
      let nativeId:string;
      let newRevision:number;
      if(old){
        // An actual human edit requires a different reviewer. The machine
        // generated no-edit draft is distinguishable by its audited origin.
        if(String(old.editorUserId)===actor && !selfReviewPermitted(actor)){
          const audit=await tx`
            SELECT snapshot->>'machineGenerated' AS "machineGenerated"
            FROM content.question_studio_native_locale_events
            WHERE native_locale_id=${String(old.id)}::uuid
            ORDER BY created_at DESC,id DESC LIMIT 1`;
          if(audit[0]?.machineGenerated!=="true")
            abortNativeReview("NATIVE_APPROVE_SELF_REVIEW_BLOCKED");
        }
        const updated=await tx`
          UPDATE content.question_studio_native_locales
          SET status='approved',revision=revision+1,reviewer_user_id=${actor}::uuid,
              reviewed_at=now(),updated_at=now()
          WHERE id=${String(old.id)}::uuid RETURNING revision`;
        nativeId=String(old.id);
        newRevision=Number(updated[0]!.revision);
      }else{
        const inserted=await tx`
          INSERT INTO content.question_studio_native_locales
            (source_generation_version_id,language_code,stem,explanation,
              options,correct_index,status,change_reason,editor_user_id,
              reviewer_user_id,reviewed_at)
          VALUES(${result.sourceVersionId}::uuid,${language},${q.stem},
            ${q.explanation},${tx.json(q.options)},${q.correctIndex},
            'approved','Native machine-generated snapshot',${actor}::uuid,${actor}::uuid,now())
          ON CONFLICT (source_generation_version_id,language_code) DO NOTHING
          RETURNING id::text AS id,revision`;
        if(!inserted[0])abortNativeReview("NATIVE_APPROVE_CONCURRENT_EDIT");
        nativeId=String(inserted[0].id);
        newRevision=Number(inserted[0].revision);
      }
      await tx`
        INSERT INTO content.question_studio_native_locale_events
          (native_locale_id,revision,action,actor_user_id,reason,snapshot)
        VALUES(${nativeId}::uuid,${newRevision},'approve',${actor}::uuid,${reason},
          ${tx.json({language,...q,status:"approved",machineGenerated:!old,quality,selfReviewedByPolicy:Boolean(old&&String(old.editorUserId)===actor&&selfReviewPermitted(actor))})})`;
      outcome.push({language,status:"approved",revision:newRevision});
    }
    return {approved:outcome,englishStatus:"approved"};
  });
}

/** Carry approved Studio revisions to the same immutable English bank version.
 * Regular promotion creates drafts. Batch acceptance preserves editorial
 * decisions and applies the Question Bank translation quality gate. */
router.post([itemPath+"/promote",itemPath+"/accept-approved"],requireAdminPermission("content.translations.review"),async(req,res)=>{
  res.setHeader("Cache-Control","private, no-store");
  const itemId=text(req.params.itemId),body=req.body as Record<string,unknown>|undefined;
  const version=Number(body?.expectedVersion),reason=text(body?.reason),userId=req.adminSession?.user.id;
  const revisions=body?.revisions as Record<string,unknown>|undefined;
  const acceptApprovedLocales=req.path.endsWith("/accept-approved");
  const locales: unknown = acceptApprovedLocales ? body?.languages : ["hi","pa"];
  if(!userId||!UUID.test(itemId)||!Number.isInteger(version)||version<1||
    !Array.isArray(locales)||locales.length<1||locales.length>2||new Set(locales).size!==locales.length||
    !locales.every(locale=>(locale==="hi"||locale==="pa")&&
      Number.isInteger(Number(revisions?.[locale]))&&Number(revisions?.[locale])>0)||
    reason.length<8||reason.length>2000){
    res.status(400).json({code:"NATIVE_PROMOTION_INVALID_REQUEST"});return;
  }
  try {
    res.json(await promoteNativeLanguages(itemId, version, reason, userId, locales, revisions, acceptApprovedLocales));
  }catch(error){
    if(error && typeof error==="object" && "nativeReviewCode" in error){
      res.status("nativeReviewHttp" in error ? Number(error.nativeReviewHttp) : 409).json({code:String(error.nativeReviewCode),
        details:"nativeReviewDetails" in error?error.nativeReviewDetails:null});return;
    }
    console.error("Native translation promotion failed",error instanceof Error?error.message:"unknown");
    res.status(500).json({code:"NATIVE_PROMOTION_UNAVAILABLE"});
  }
});

async function promoteNativeLanguages(
  itemId:string, version:number, reason:string, userId:string, locales:Locale[],
  revisions:Record<string,unknown>|undefined, acceptApprovedLocales:boolean,
) {
  const bankStatus=acceptApprovedLocales?"approved":"draft";
  const source=await sourceFor(itemId,version);
  if('code' in source) abortNativeReview(source.code,undefined,source.http);
  return sqlClient.begin(async tx=>{
    const items=await tx`SELECT i.status::text AS status,
         i.current_version_number AS version,
         i.accepted_question_id::text AS "questionId",
         i.accepted_question_version_id::text AS "questionVersionId",
         v.id::text AS "generationVersionId"
      FROM content.generation_run_items i
      JOIN content.generation_item_versions v ON v.generation_item_id=i.id
        AND v.version_number=i.current_version_number
      WHERE i.id=${itemId}::uuid FOR UPDATE OF i`;
    const item=items[0];
    if(!item || Number(item.version)!==version ||
       String(item.generationVersionId)!==source.sourceVersionId) abortNativeReview("NATIVE_PROMOTION_SOURCE_CHANGED");
    if(item.status!=="approved"||!item.questionVersionId||!item.questionId)
      abortNativeReview("NATIVE_PROMOTION_ENGLISH_NOT_ACCEPTED");
    await tx`SELECT id FROM content.questions WHERE id=${String(item.questionId)}::uuid FOR UPDATE`;
    const bank=await tx`SELECT q.id::text AS "questionId",q.status::text AS status,
          q.approved_version_id::text AS "approvedVersionId",
          q.published_version_id::text AS "publishedVersionId",
          v.id::text AS "versionId",v.stem,v.explanation,
          v.exam_version_id::text AS "examVersionId",
          v.answer_model->'generation'->>'language' AS "sourceLanguage",
          v.answer_model->'generation'->>'questionBankAcceptanceMode' AS "bankAcceptanceMode",
          q.primary_taxonomy_node_id::text AS "taxonomyNodeId",
          COALESCE(json_agg(json_build_object('key',o.option_key,'text',o.text,
            'sortOrder',o.sort_order,'isCorrect',o.is_correct) ORDER BY o.sort_order)
            FILTER (WHERE o.id IS NOT NULL),'[]'::json) AS options
        FROM content.questions q JOIN content.question_versions v ON v.question_id=q.id
        LEFT JOIN content.question_options o ON o.question_version_id=v.id
        WHERE q.id=${String(item.questionId)}::uuid
          AND v.id=${String(item.questionVersionId)}::uuid AND q.deleted_at IS NULL
        GROUP BY q.id,v.id`;
    const b=bank[0];
    if(!b||!["approved","published"].includes(String(b.status))||
       ![b.approvedVersionId,b.publishedVersionId].includes(item.questionVersionId))
      abortNativeReview("NATIVE_PROMOTION_BANK_SOURCE_NOT_APPROVED");
    const sourceOptions=source.source.options;
    const bankOptions=Array.isArray(b.options)?b.options as Array<Record<string,unknown>>:[];
    if(text(b.sourceLanguage)&&b.sourceLanguage!=="en" ||
       text(b.stem)!==source.source.stem || text(b.explanation)!==source.source.explanation ||
       bankOptions.length!==sourceOptions.length ||
       bankOptions.some((o,index)=>text(o.text)!==sourceOptions[index] ||
         Boolean(o.isCorrect)!==(index===source.source.correctIndex) ||
         text(o.key)!==String.fromCharCode(65+index)))
      abortNativeReview("NATIVE_PROMOTION_BANK_SOURCE_PARITY_FAILED");
    if(!b.examVersionId && b.bankAcceptanceMode!=="BANK_ONLY")
      abortNativeReview("NATIVE_PROMOTION_BANK_TAXONOMY_REQUIRED");

    const drafts=await tx`SELECT id::text AS id,language_code AS language,
        stem,explanation,options,correct_index AS "correctIndex",revision,status,
        editor_user_id::text AS "editorUserId",reviewer_user_id::text AS "reviewerUserId"
      FROM content.question_studio_native_locales
      WHERE source_generation_version_id=${source.sourceVersionId}::uuid
        AND language_code = ANY(${locales}::text[])
      ORDER BY language_code FOR UPDATE`;
    if(drafts.length!==locales.length || drafts.some(d=>d.status!=="approved" ||
        Number(d.revision)!==Number(revisions?.[String(d.language)]) ||
        !d.reviewerUserId || d.correctIndex!==source.source.correctIndex ||
        !Array.isArray(d.options)||d.options.length!==sourceOptions.length))
      abortNativeReview("NATIVE_PROMOTION_LOCALES_NOT_APPROVED");
    const machineAuthored=new Set<string>();
    for(const d of drafts) {
      if(d.editorUserId!==d.reviewerUserId)continue;
      // Accounts on the self-review allowlist may promote their own approved edits.
      if(selfReviewPermitted(userId)){machineAuthored.add(String(d.language));continue;}
      // Generated language content has no human translator. Only a
      // machine-origin audit event for this exact approved revision
      // qualifies; manually edited self-reviews never qualify.
      const events=await tx`
        SELECT snapshot->>'machineGenerated' AS "machineGenerated",revision
        FROM content.question_studio_native_locale_events
        WHERE native_locale_id=${String(d.id)}::uuid AND action='approve'
        ORDER BY created_at DESC,id DESC LIMIT 1`;
      if(events[0]?.machineGenerated!=="true" ||
         Number(events[0]?.revision)!==Number(d.revision))
        abortNativeReview("NATIVE_PROMOTION_SELF_REVIEW_BLOCKED");
      machineAuthored.add(String(d.language));
    }

    const result:Record<string,string>={};
    for(const d of drafts){
      const language=String(d.language);
      const languageRows=b.examVersionId ? await tx`
        SELECT l.id::text AS id FROM catalog.languages l
        JOIN catalog.exam_version_languages evl ON evl.language_id=l.id
        WHERE lower(l.code)=${language} AND l.is_active=true
          AND evl.exam_version_id=${String(b.examVersionId)}::uuid LIMIT 1` : await tx`
        SELECT l.id::text AS id FROM catalog.languages l
        WHERE lower(l.code)=${language} AND l.is_active=true LIMIT 1`;
      const languageId=String(languageRows[0]?.id??"");
      if(!languageId) abortNativeReview("NATIVE_PROMOTION_LANGUAGE_NOT_ALLOWED");
      const existing=await tx`SELECT id::text AS id,status FROM content.question_translations
        WHERE question_version_id=${String(b.versionId)}::uuid
          AND language_id=${languageId}::uuid FOR UPDATE`;
      // Never replace an existing translation or its review history.
      if(existing.length) {
        if(acceptApprovedLocales && existing[0]?.status==="approved"){
          const events=await tx`SELECT 1 FROM content.question_studio_native_locale_events
            WHERE native_locale_id=${String(d.id)}::uuid AND revision=${Number(d.revision)}
              AND action='send_to_bank_review' AND snapshot->>'translationId'=${String(existing[0].id)}
              AND snapshot->>'bankStatus'='approved'`;
          if(events.length){
            result[language]=String(existing[0].id);
            continue;
          }
        }
        abortNativeReview("NATIVE_PROMOTION_TRANSLATION_ALREADY_EXISTS");
      }
      if(acceptApprovedLocales && !machineAuthored.has(language) && d.editorUserId===userId)
        abortNativeReview("NATIVE_PROMOTION_SELF_REVIEW_BLOCKED");
      const options=(d.options as string[]).map((option,index)=>({
        key:String.fromCharCode(65+index),text:String(option),sortOrder:index+1,
      }));
      const baseOptions=sourceOptions.map((option,index)=>({
        key:String.fromCharCode(65+index),text:option,sortOrder:index+1,
      }));
      const termRows=await tx`SELECT source_text AS "sourceText",
        preferred_text AS "preferredText",forbidden_variants AS "forbiddenVariants"
        FROM content.translation_terms
        WHERE language_id=${languageId}::uuid AND is_active=true
          AND (scope_taxonomy_node_id IS NULL OR scope_taxonomy_node_id=${b.taxonomyNodeId??null}::uuid)`;
      const quality=evaluateTranslationQuality({
        allowIndependentExplanation: true,
        source:{stem:source.source.stem,explanation:source.source.explanation,options:baseOptions},
        target:{stem:String(d.stem),explanation:String(d.explanation),options},
        languageCode:language,
        terms:termRows.map(t=>({
          sourceText:String(t.sourceText),preferredText:String(t.preferredText),
          forbiddenVariants:Array.isArray(t.forbiddenVariants)?t.forbiddenVariants.map(String):[],
        })),
      });
      if(!quality.approvable) abortNativeReview("NATIVE_PROMOTION_QUALITY_BLOCKED");
      const inserted=await tx`
        INSERT INTO content.question_translations
          (question_version_id,language_id,stem,explanation,status,translator_user_id,
            reviewer_user_id,reviewed_at,quality_snapshot)
        VALUES(${String(b.versionId)}::uuid,${languageId}::uuid,${String(d.stem)},
          ${String(d.explanation)},${bankStatus},
          ${machineAuthored.has(language)?null:String(d.editorUserId)}::uuid,
          ${acceptApprovedLocales?String(d.reviewerUserId):null}::uuid,
          CASE WHEN ${acceptApprovedLocales} THEN now() ELSE NULL END,${tx.json(quality)})
        ON CONFLICT (question_version_id,language_id) DO NOTHING RETURNING id::text AS id`;
      if(!inserted.length) abortNativeReview("NATIVE_PROMOTION_TRANSLATION_ALREADY_EXISTS");
      const translationId=String(inserted[0]!.id);
      for(const option of options) await tx`
        INSERT INTO content.question_translation_options
          (question_translation_id,option_key,text,sort_order)
        VALUES(${translationId}::uuid,${option.key},${option.text},${option.sortOrder})`;
      await tx`INSERT INTO content.question_studio_native_locale_events
        (native_locale_id,revision,action,actor_user_id,reason,snapshot)
        VALUES(${String(d.id)}::uuid,${Number(d.revision)},'send_to_bank_review',
          ${userId}::uuid,${reason},
          ${tx.json({translationId,questionVersionId:b.versionId,language,quality,bankStatus})})`;
      result[language]=translationId;
    }
    return {translations:result,questionVersionId:String(b.versionId),status:bankStatus};
  });
}

router.post("/native-editorial/batch-accept",
  requireAdminPermission("content.generation.read"),
  requireAdminPermission("content.generation.review"),
  requireAdminPermission("content.translations.review"),
  async (req,res)=>{
    res.setHeader("Cache-Control","private, no-store");
    const actor=req.adminSession?.user.id;
    const {items,languages}=req.body ?? {};
    if (!actor || !Array.isArray(items) || items.length<1 || items.length>25 ||
      !items.every(item=>item && typeof item.itemId==="string" && UUID.test(item.itemId) &&
        Number.isSafeInteger(item.expectedVersion) && item.expectedVersion>0) ||
      new Set(items.map(item=>item.itemId.toLowerCase())).size!==items.length ||
      !Array.isArray(languages) || languages.length<1 || languages.length>2 ||
      new Set(languages).size!==languages.length || !languages.every(locale=>locale==="hi" || locale==="pa")) {
      res.status(400).json({code:"NATIVE_BATCH_INVALID_REQUEST"});return;
    }
    const reason="Bulk review approval for the current topic batch";
    const results=[];
    for (let offset=0;offset<items.length;offset+=4) {
      results.push(...await Promise.all(items.slice(offset,offset+4).map(async ({itemId,expectedVersion})=>{
        try {
          const approval=await approveNativeLanguages(itemId,expectedVersion,reason,actor,languages);
          const revisions=Object.fromEntries(approval.approved.map(locale=>[locale.language,locale.revision]));
          await promoteNativeLanguages(itemId,expectedVersion,reason,actor,languages,revisions,true);
          return {itemId,ok:true};
        } catch (error) {
          if (error && typeof error==="object" && "nativeReviewCode" in error)
            return {itemId,ok:false,code:String(error.nativeReviewCode),details:"nativeReviewDetails" in error?error.nativeReviewDetails:null};
          console.error("Native batch handoff failed",error instanceof Error?error.message:"unknown");
          return {itemId,ok:false,code:"NATIVE_BATCH_UNAVAILABLE"};
        }
      })));
    }
    res.json({results});
  },
);

// Read-only multilingual detail: Studio approval is distinct from Question Bank handoff.
router.get("/bank-question/:questionId/languages",requireAdminPermission("content.generation.read"),async(req,res)=>{
  res.setHeader("Cache-Control","private, no-store");
  const questionId=text(req.params.questionId);
  if(!UUID.test(questionId)){res.status(400).json({code:"BANK_NATIVE_INVALID_ID"});return;}
  try{
    const bank=await sqlClient`
      SELECT q.id::text AS id,COALESCE(q.approved_version_id,q.current_draft_version_id)::text AS "versionId"
      FROM content.questions q WHERE q.id=${questionId}::uuid AND q.deleted_at IS NULL LIMIT 1`;
    const versionId=String(bank[0]?.versionId??"");
    if(!versionId){res.status(404).json({code:"BANK_NATIVE_NOT_FOUND"});return;}
    const studio=await sqlClient`
      SELECT i.id::text AS "itemId",i.current_version_number AS "studioVersion",
        v.id::text AS "sourceVersionId"
      FROM content.generation_run_items i
      JOIN content.generation_item_versions v
        ON v.generation_item_id=i.id AND v.version_number=i.current_version_number
      WHERE i.accepted_question_id=${questionId}::uuid
        AND i.accepted_question_version_id=${versionId}::uuid
      ORDER BY i.updated_at DESC LIMIT 1`;
    const studioVersion=String(studio[0]?.sourceVersionId??"");
    const studioRows=studioVersion?await sqlClient`
      SELECT language_code AS language,stem,explanation,options,
        correct_index AS "correctIndex",status,revision
      FROM content.question_studio_native_locales
      WHERE source_generation_version_id=${studioVersion}::uuid AND status='approved'
      ORDER BY language_code`:[];
    const bankRows=await sqlClient`
      SELECT l.code AS language,t.id::text AS id,t.stem,t.explanation,t.status,
        COALESCE(jsonb_agg(jsonb_build_object('key',o.option_key,'text',o.text,'sortOrder',o.sort_order)
          ORDER BY o.sort_order) FILTER(WHERE o.id IS NOT NULL),'[]'::jsonb) AS options
      FROM content.question_translations t
      JOIN catalog.languages l ON l.id=t.language_id
      LEFT JOIN content.question_translation_options o ON o.question_translation_id=t.id
      WHERE t.question_version_id=${versionId}::uuid AND lower(l.code) IN ('hi','pa')
      GROUP BY l.code,t.id,t.stem,t.explanation,t.status`;
    const locales=new Map<string,Record<string,unknown>>();
    for(const row of studioRows)locales.set(String(row.language),{
      language:row.language,stem:row.stem,explanation:row.explanation,
      options:row.options,correctIndex:row.correctIndex,
      status:"approved_in_studio",source:"studio",revision:row.revision,
    });
    for(const row of bankRows)locales.set(String(row.language),{
      language:row.language,stem:row.stem,explanation:row.explanation,
      options:row.options,status:row.status,source:"question_bank",translationId:row.id,
      correctIndex:studioRows.find(v=>v.language===row.language)?.correctIndex??null,
    });
    res.json({questionId,questionVersionId:versionId,studioItemId:studio[0]?.itemId??null,
      studioVersion:studio[0]?.studioVersion??null,
      languages:["hi","pa"].map(language=>locales.get(language)??{
        language,status:"not_handed_off",source:"none",
      })});
  }catch(error){
    console.error("Question Bank native languages read failed",error instanceof Error?error.message:"unknown");
    res.status(500).json({code:"BANK_NATIVE_LANGUAGES_UNAVAILABLE"});
  }
});

export default router;
