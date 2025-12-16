CREATE TABLE `bars` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`pin` text NOT NULL,
	`level` integer DEFAULT 3,
	`created_at` integer
);
--> statement-breakpoint
CREATE TABLE `customers` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`preferences` text,
	`exploration` text DEFAULT 'orbit',
	`history` text,
	`visit_count` integer DEFAULT 0,
	`last_visit` integer,
	`created_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `customers_phone_unique` ON `customers` (`phone`);--> statement-breakpoint
CREATE TABLE `orders` (
	`id` text PRIMARY KEY NOT NULL,
	`bar_id` text NOT NULL,
	`customer_id` text,
	`recipe_id` text NOT NULL,
	`rating` integer,
	`created_at` integer,
	FOREIGN KEY (`bar_id`) REFERENCES `bars`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`customer_id`) REFERENCES `customers`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`recipe_id`) REFERENCES `recipes`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_inventory` (
	`id` text PRIMARY KEY NOT NULL,
	`bar_id` text NOT NULL,
	`ingredient_id` text NOT NULL,
	`in_stock` integer DEFAULT true,
	`quantity` integer,
	`updated_at` integer,
	FOREIGN KEY (`bar_id`) REFERENCES `bars`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`ingredient_id`) REFERENCES `ingredients`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_inventory`("id", "bar_id", "ingredient_id", "in_stock", "quantity", "updated_at") SELECT "id", "bar_id", "ingredient_id", "in_stock", "quantity", "updated_at" FROM `inventory`;--> statement-breakpoint
DROP TABLE `inventory`;--> statement-breakpoint
ALTER TABLE `__new_inventory` RENAME TO `inventory`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
ALTER TABLE `ingredients` ADD `subcategory` text;--> statement-breakpoint
ALTER TABLE `ingredients` ADD `created_at` integer;--> statement-breakpoint
ALTER TABLE `ingredients` DROP COLUMN `pairings`;--> statement-breakpoint
ALTER TABLE `ingredients` DROP COLUMN `clashes`;--> statement-breakpoint
ALTER TABLE `recipes` ADD `ice` text;--> statement-breakpoint
ALTER TABLE `recipes` ADD `tags` text;--> statement-breakpoint
ALTER TABLE `templates` ADD `description` text;--> statement-breakpoint
ALTER TABLE `templates` DROP COLUMN `balance_rules`;