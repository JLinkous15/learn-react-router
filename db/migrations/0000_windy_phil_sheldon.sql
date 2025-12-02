CREATE TABLE "user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"name" varchar(30),
	"email" varchar(50),
	"isActive" boolean DEFAULT true,
	"futures" varchar(8)[] DEFAULT '{}' NOT NULL,
	"options" varchar(8)[] DEFAULT '{}' NOT NULL,
	"stocks" varchar(8)[] DEFAULT '{}' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "trades" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"user_id" uuid NOT NULL,
	"ticker" varchar(10) NOT NULL,
	"quantity" numeric(12, 4) NOT NULL,
	"price" numeric(12, 4) NOT NULL,
	"executed_at" timestamp DEFAULT now() NOT NULL
);
