CREATE TABLE enquiries (
 reference TEXT PRIMARY KEY, request_key TEXT NOT NULL UNIQUE, digest TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, name TEXT NOT NULL, service TEXT NOT NULL,
 venue TEXT NOT NULL, event_date TEXT, reply_method TEXT NOT NULL, contact TEXT NOT NULL,
 duration TEXT NOT NULL, notes TEXT NOT NULL, consent INTEGER NOT NULL CHECK(consent=1)
);
