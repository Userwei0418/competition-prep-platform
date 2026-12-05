CREATE TABLE `competition_overrides` (
	`id` text PRIMARY KEY NOT NULL,
	`revision` integer NOT NULL,
	`record` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `experience_posts` (
	`id` text PRIMARY KEY NOT NULL,
	`competition_id` text NOT NULL,
	`track_name` text NOT NULL,
	`edition` text NOT NULL,
	`award` text NOT NULL,
	`title` text NOT NULL,
	`author_name` text NOT NULL,
	`author_grade` text NOT NULL,
	`author_student_no` text,
	`prep_timeline` text NOT NULL,
	`pitfalls` text NOT NULL,
	`advice` text NOT NULL,
	`resource_links` text NOT NULL,
	`status` text NOT NULL,
	`created_at` text NOT NULL,
	`reviewed_at` text
);
--> statement-breakpoint
CREATE INDEX `experience_posts_competition_idx` ON `experience_posts` (`competition_id`);--> statement-breakpoint
CREATE INDEX `experience_posts_status_idx` ON `experience_posts` (`status`);