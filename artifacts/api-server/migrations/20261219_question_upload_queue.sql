BEGIN;
CREATE TABLE IF NOT EXISTS content.question_upload_batches (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 filename text NOT NULL,
 defaults jsonb NOT NULL,
 author uuid NOT NULL REFERENCES identity.users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 revision integer NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS content.question_upload_items (
 id uuid PRIMARY KEY,
 batch_id uuid NOT NULL REFERENCES content.question_upload_batches(id),
 row_no int NOT NULL,
 group_id uuid NOT NULL,
 payload jsonb NOT NULL,
 fingerprint text NOT NULL,
 issues jsonb NOT NULL DEFAULT '[]',
 duplicate_of text,
 duplicate_review text,
 status text NOT NULL CHECK (status IN ('ready','invalid','duplicate','approved','deleted')),
 question_id uuid REFERENCES content.questions(id),
 approved_by uuid REFERENCES identity.users(id),
 approved_at timestamptz,
 modified_by uuid NOT NULL REFERENCES identity.users(id),
 modified_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(batch_id,row_no),
 CHECK ((status='approved') = (question_id IS NOT NULL))
);
CREATE INDEX IF NOT EXISTS question_upload_pending ON content.question_upload_items(fingerprint)
 WHERE status IN ('ready','invalid','duplicate');
COMMIT;
