exports.up = (pgm) => {
  pgm.sql("CREATE INDEX review_event_recent_idx ON review_event (reviewed_at DESC, id DESC)");
};

exports.down = (pgm) => { pgm.sql("DROP INDEX review_event_recent_idx"); };
