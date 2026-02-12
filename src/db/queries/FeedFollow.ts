import { db } from "../index.js";
import { feedFollows, feeds, users } from "../../schema.js";
import { eq } from "drizzle-orm";

// ≈‰‘«¡ „ «»⁄… ÃœÌœ…
export async function createFeedFollow(userId: string, feedId: string) {
    const [newFollow] = await db.insert(feedFollows).values({
        user_id: userId,
        feed_id: feedId,
    }).returning();

    const [result] = await db
        .select({
            id: feedFollows.id,
            created_at: feedFollows.created_at,
            updated_at: feedFollows.updated_at,
            user: users.name,
            feed: feeds.name
        })
        .from(feedFollows)
        .innerJoin(users, eq(feedFollows.user_id, users.id))
        .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
        .where(eq(feedFollows.id, newFollow.id));

    return result;
}

// Ã·» Ã„Ì⁄ «·„ «»⁄«  ·„” Œœ„ „⁄Ì‰
export async function getFeedFollowsForUser(userId: string) {
    const results = await db
        .select({
            id: feedFollows.id,
            created_at: feedFollows.created_at,
            updated_at: feedFollows.updated_at,
            feed_name: feeds.name,
            feed_url: feeds.url,
            user_name: users.name
        })
        .from(feedFollows)
        .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
        .innerJoin(users, eq(feedFollows.user_id, users.id))
        .where(eq(feedFollows.user_id, userId));

    return results;
}
