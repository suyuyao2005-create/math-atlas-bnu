CREATE TABLE feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author TEXT NOT NULL,
  staff INTEGER NOT NULL DEFAULT 0,
  course TEXT NOT NULL,
  lesson TEXT NOT NULL,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL,
  hidden INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE feedback_comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic INTEGER NOT NULL REFERENCES feedback(id),
  author TEXT NOT NULL,
  staff INTEGER NOT NULL DEFAULT 0,
  body TEXT NOT NULL,
  created INTEGER NOT NULL,
  hidden INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE feedback_votes (
  topic INTEGER NOT NULL REFERENCES feedback(id),
  author TEXT NOT NULL,
  PRIMARY KEY (topic, author)
);
--> statement-breakpoint
CREATE INDEX feedback_recent ON feedback(hidden,updated DESC);
--> statement-breakpoint
CREATE INDEX feedback_thread ON feedback_comments(topic,hidden,id);
--> statement-breakpoint
CREATE INDEX feedback_user ON feedback(author,created);
--> statement-breakpoint
CREATE INDEX comments_user ON feedback_comments(author,created);
