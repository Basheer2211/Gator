// src/handlerUnfollow.ts
import { deleteFeedFollow } from "./db/queries/feeds.js";
import { readConfig } from "./config.js";
import type { User } from "./schema.js";
import { getUserByName } from "./db/queries/feeds.js";

export async function handlerUnfollow(...args: string[]): Promise<number> {
    if (args.length < 1) {
        console.error("Usage: unfollow <feed-url>");
        return 1;
    }

    const feedUrl = args[0];

    // ‰ÃÌ» «·„” Œœ„ «·Õ«·Ì „‰ config
    const config = readConfig();
    const userName = config.currentUserName;

    if (!userName) {
        console.error("You must be logged in to unfollow a feed.");
        return 1;
    }

    try {
        const success = await deleteFeedFollow(userName, feedUrl);

        if (success) {
            console.log(`You have unfollowed feed: ${feedUrl}`);
            return 0;
        } else {
            console.log(`Feed not found or you were not following it: ${feedUrl}`);
            return 1;
        }
    } catch (err) {
        console.error("Error unfollowing feed:", err);
        return 1;
    }
}