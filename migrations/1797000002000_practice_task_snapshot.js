exports.up = (pgm) => {
  pgm.sql("ALTER TABLE practice_attempt ADD COLUMN task_snapshot jsonb");
};

exports.down = (pgm) => {
  pgm.sql("ALTER TABLE practice_attempt DROP COLUMN task_snapshot");
};
