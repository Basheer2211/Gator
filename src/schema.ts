import { pgTable, uuid, text, timestamp, serial, primaryKey, foreignKey, uniqueIndex } from "drizzle-orm/pg-core";


export const users = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom().notNull(),
    created_at: timestamp("created_at").notNull().defaultNow(),
    updated_at: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
    name: text("name").notNull().unique(),
});

export const feeds = pgTable("feeds", {
    id: uuid("id").primaryKey().defaultRandom(),
    last_fetched_at: timestamp("last_fetched_at", { withTimezone: true }),
    created_at: timestamp("created_at").defaultNow(),
    updated_at: timestamp("updated_at").defaultNow(),
    name: text("name").notNull(),
    url: text("url").notNull().unique(),
    user_id: uuid("user_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
});
export const feedFollows = pgTable("feed_follows", {
    id: uuid("id").primaryKey().defaultRandom(),
    created_at: timestamp("created_at").defaultNow(),
    updated_at: timestamp("updated_at").defaultNow(),
    user_id: uuid("user_id").notNull(),
    feed_id: uuid("feed_id").notNull(),
}, (table) => {
    return {
        user_feed_unique: uniqueIndex("user_feed_unique").on(table.user_id, table.feed_id)
    };
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Feed = typeof feeds.$inferSelect;
export type NewFeed = typeof feeds.$inferInsert;
