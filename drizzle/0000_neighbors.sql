CREATE TABLE profiles17 (
 owner TEXT PRIMARY KEY NOT NULL,
 code TEXT UNIQUE NOT NULL,
 avatar INTEGER NOT NULL,
 alias INTEGER NOT NULL,
 picture TEXT,
 updated INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE ties17 (
 pair TEXT PRIMARY KEY NOT NULL,
 sender TEXT NOT NULL,
 recipient TEXT NOT NULL,
 accepted INTEGER NOT NULL DEFAULT 0,
 sender_heart INTEGER NOT NULL DEFAULT 0,
 recipient_heart INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE INDEX ties_sender17 ON ties17(sender);
--> statement-breakpoint
CREATE INDEX ties_recipient17 ON ties17(recipient);
