-- Quick Desk: one editable working document per date, with its revision history.
-- Students only ever see the learning resources published from it.
CREATE TABLE IF NOT EXISTS content.current_affairs_desk_days (
  desk_date DATE PRIMARY KEY,
  stage TEXT NOT NULL DEFAULT 'draft' CHECK (stage IN ('draft', 'review', 'approved', 'published')),
  document JSONB NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1 CHECK (revision >= 1),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by UUID REFERENCES identity.users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS content.current_affairs_desk_history (
  desk_date DATE NOT NULL REFERENCES content.current_affairs_desk_days(desk_date) ON DELETE CASCADE,
  revision INTEGER NOT NULL CHECK (revision >= 1),
  action TEXT NOT NULL,
  stage TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT '',
  document JSONB NOT NULL,
  actor_user_id UUID REFERENCES identity.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (desk_date, revision)
);
