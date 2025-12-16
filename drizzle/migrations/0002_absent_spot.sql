CREATE TABLE `bar_menu` (
	`id` text PRIMARY KEY NOT NULL,
	`bar_id` text NOT NULL,
	`recipe_id` text NOT NULL,
	`price` real NOT NULL,
	`available` integer DEFAULT true,
	`featured` integer DEFAULT false,
	`sort_order` integer DEFAULT 0,
	`created_at` integer,
	FOREIGN KEY (`bar_id`) REFERENCES `bars`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`recipe_id`) REFERENCES `recipes`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `tabs` (
	`id` text PRIMARY KEY NOT NULL,
	`bar_id` text NOT NULL,
	`customer_id` text,
	`customer_name` text,
	`status` text DEFAULT 'open',
	`total` real DEFAULT 0,
	`opened_at` integer,
	`closed_at` integer,
	FOREIGN KEY (`bar_id`) REFERENCES `bars`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`customer_id`) REFERENCES `customers`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
ALTER TABLE `orders` ADD `tab_id` text REFERENCES tabs(id);--> statement-breakpoint
ALTER TABLE `orders` ADD `status` text DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `orders` ADD `price` real;--> statement-breakpoint
ALTER TABLE `orders` ADD `notes` text;--> statement-breakpoint
ALTER TABLE `orders` ADD `prepared_at` integer;--> statement-breakpoint
ALTER TABLE `orders` ADD `delivered_at` integer;