exports.up = (pgm) => {
  pgm.sql(`CREATE TABLE study_note_original (
    id text PRIMARY KEY CHECK (id ~ '^[0-9a-f]{64}$'),
    filename text NOT NULL,
    markdown text NOT NULL
  );
  CREATE TABLE study_note (
    id uuid PRIMARY KEY,
    revision integer NOT NULL DEFAULT 1 CHECK (revision > 0),
    draft jsonb NOT NULL,
    original_id text REFERENCES study_note_original (id),
    original_section text,
    updated_at timestamptz NOT NULL DEFAULT now(),
    approval jsonb,
    CHECK ((original_id IS NULL) = (original_section IS NULL))
  );
  CREATE INDEX study_note_updated_idx ON study_note (updated_at DESC, id);
  CREATE TABLE study_note_operation (
    id uuid PRIMARY KEY,
    fingerprint text NOT NULL,
    result jsonb
  );`);
};

exports.down = (pgm) => {
  pgm.sql("DROP TABLE study_note_operation; DROP TABLE study_note; DROP TABLE study_note_original;");
};
