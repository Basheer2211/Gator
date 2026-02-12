import { db } from "../index.js";
import { feeds, users, type Feed, type NewFeed, type User } from "../../schema.js";
import { eq } from "drizzle-orm";
import { feedFollows } from "../../schema.js";
import { sql, asc } from "drizzle-orm";

export type FeedWithUser = Feed & { user: User };

export async function createFeed(feedData: NewFeed): Promise<Feed> {
    try {
        const [feed] = await db.insert(feeds).values(feedData).returning();
        return feed;
    } catch (err) {
        console.error("Error creating feed:", err);
        throw err;
    }
}

export async function getUserByName(name: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.name, name));
    return user;
}
export async function getFeedByUrl(url: string) {
    const [feed] = await db
        .select()
        .from(feeds)
        .where(eq(feeds.url, url));
    return feed;
}

export async function getAllFeeds(): Promise<FeedWithUser[]> {
    const results = await db
        .select()
        .from(feeds)
        .leftJoin(users, eq(feeds.user_id, users.id));

    return results.map(({ feeds, users }) => ({
        ...feeds,
        user_id: feeds.user_id, // Â–« √ﬂÌœ „‘ null ·√‰Â foreign key
        user: users! as User, // users „‘ null ·√‰ ›ÌÂ user_id
    }));
}
export async function markFeedFetched(feedId: string): Promise<void> {
    try {
        const now = new Date();
        await db
            .update(feeds)
            .set({
                last_fetched_at: now,
                updated_at: now
            })
            .where(eq(feeds.id, feedId));
    } catch (err) {
        console.error("Error marking feed as fetched:", err);
        throw err;
    }
}
export async function getNextFeedToFetch(): Promise<typeof feeds.$inferSelect | null> {
    try {
        const [feed] = await db
            .select()
            .from(feeds)
            .orderBy(
                sql`${feeds.last_fetched_at} NULLS FIRST`,
                asc(feeds.last_fetched_at)
            )
            .limit(1);

        return feed || null;
    } catch (err) {
        console.error("Error getting next feed to fetch:", err);
        throw err;
    }
}

// ? («Œ Ì«—Ì) œ«·… „”«⁄œ… ·Ã·» ﬂ· «·›Ìœ«  „⁄ Êﬁ  ¬Œ— Ã·»
export async function getAllFeedsWithFetchTime(): Promise<Feed[]> {
    try {
        return await db
            .select()
            .from(feeds)
            .orderBy(
                sql`${feeds.last_fetched_at} NULLS FIRST`,
                asc(feeds.last_fetched_at)
            );
    } catch (err) {
        console.error("Error getting all feeds:", err);
        throw err;
    }
}
