CREATE TABLE "feed_follows" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"user_id" uuid NOT NULL,
	"feed_id" uuid NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "user_feed_unique" ON "feed_follows" USING btree ("user_id","feed_id");