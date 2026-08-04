CREATE TYPE "public"."quest_report_reason" AS ENUM('incorrect_information', 'inappropriate_content', 'closed_or_unavailable', 'other');--> statement-breakpoint
CREATE TABLE "quest_reports" (
	"id" text PRIMARY KEY NOT NULL,
	"quest_id" text NOT NULL,
	"user_id" text NOT NULL,
	"reason" "quest_report_reason" NOT NULL,
	"details" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "quest_reports" ADD CONSTRAINT "quest_reports_quest_id_quests_id_fk" FOREIGN KEY ("quest_id") REFERENCES "public"."quests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quest_reports" ADD CONSTRAINT "quest_reports_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "quest_reports_quest_created_at_idx" ON "quest_reports" USING btree ("quest_id","created_at");--> statement-breakpoint
CREATE INDEX "quest_reports_user_id_idx" ON "quest_reports" USING btree ("user_id");