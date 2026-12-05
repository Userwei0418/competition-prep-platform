CREATE TABLE `ledger_overrides` (
	`owner` text NOT NULL,
	`id` text NOT NULL,
	`revision` integer NOT NULL,
	`record` text NOT NULL,
	PRIMARY KEY(`owner`, `id`)
);
