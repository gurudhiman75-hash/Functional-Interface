import type { sqlClient } from "./db";
import { languageCodesFromSettings } from "./admin-translation-operations";

// The base stem is English only when English was actually supplied.
export async function missingUploadLanguages(
  sql: typeof sqlClient,
  settings: unknown,
  versionIds: string[],
) {
  const codes = languageCodesFromSettings(settings);
  return sql`
 SELECT DISTINCT v.id::text AS id,requested.code AS language
 FROM content.question_versions v
 CROSS JOIN jsonb_array_elements_text(${JSON.stringify(codes)}::jsonb) requested(code)
 WHERE v.id IN (SELECT value::uuid FROM jsonb_array_elements_text(${JSON.stringify(versionIds)}::jsonb))
 AND v.answer_model->>'sourceType'='IMPORTED'
 AND NOT (requested.code='en' AND coalesce(v.answer_model->>'sourceLanguage','')='en')
 AND (requested.code='en' OR NOT EXISTS (
 SELECT 1 FROM content.question_translations t JOIN catalog.languages l ON l.id=t.language_id
 WHERE t.question_version_id=v.id AND lower(l.code)=requested.code AND l.is_active AND t.status='approved'
 AND (SELECT count(*) FROM content.question_translation_options o WHERE o.question_translation_id=t.id)=4
 ))`;
}
