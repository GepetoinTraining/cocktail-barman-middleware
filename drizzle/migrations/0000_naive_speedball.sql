CREATE TABLE `ingredients` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`abv` real DEFAULT 0,
	`flavor` text,
	`pairings` text,
	`clashes` text
);
--> statement-breakpoint
CREATE TABLE `inventory` (
	`id` text PRIMARY KEY NOT NULL,
	`bar_id` text NOT NULL,
	`ingredient_id` text,
	`in_stock` integer DEFAULT true,
	`level` integer,
	FOREIGN KEY (`ingredient_id`) REFERENCES `ingredients`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `profiles` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text,
	`preferences` text,
	`tolerances` text,
	`exploration` text,
	`history` text,
	`created_at` integer
);
--> statement-breakpoint
CREATE TABLE `ratings` (
	`id` text PRIMARY KEY NOT NULL,
	`profile_id` text,
	`recipe_id` text,
	`score` integer,
	`notes` text,
	`created_at` integer,
	FOREIGN KEY (`profile_id`) REFERENCES `profiles`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`recipe_id`) REFERENCES `recipes`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `recipes` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`template_id` text,
	`category` text NOT NULL,
	`spec` text,
	`glass` text,
	`technique` text,
	`garnish` text,
	`description` text,
	`flavor_profile` text,
	`created_at` integer,
	FOREIGN KEY (`template_id`) REFERENCES `templates`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `templates` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slots` text,
	`technique` text NOT NULL,
	`balance_rules` text,
	`default_glass` text
);
