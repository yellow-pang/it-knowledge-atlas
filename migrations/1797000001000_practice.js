exports.up = (pgm) => {
  pgm.sql(`CREATE TABLE practice_attempt (
    id uuid PRIMARY KEY,
    concept_id text NOT NULL CHECK (concept_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    task_id text NOT NULL CHECK (task_id = 'recall' OR task_id ~ '^exam-[a-z0-9]+(-[a-z0-9]+)*$'),
    outline text NOT NULL CHECK (char_length(outline) <= 3000),
    keywords text NOT NULL CHECK (char_length(keywords) <= 1000),
    body text NOT NULL CHECK (char_length(body) <= 12000),
    improvement text NOT NULL CHECK (char_length(improvement) <= 3000),
    checks text[] NOT NULL CHECK (
      checks <@ ARRAY['definition', 'structure', 'comparison', 'application']::text[]
      AND array_position(checks, NULL) IS NULL
    ),
    submitted_at timestamptz NOT NULL DEFAULT clock_timestamp(),
    CHECK (outline <> '' OR keywords <> '' OR body <> '')
  );
  CREATE INDEX practice_attempt_concept_idx ON practice_attempt (concept_id, submitted_at DESC, id DESC);`);
};

exports.down = (pgm) => { pgm.sql("DROP TABLE practice_attempt;"); };
