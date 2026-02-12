


import { getUserByName } from "../db/queries/users.js";
import { createFeedFollow } from "../db/queries/FeedFollow.js";
import { getFeedByUrl } from "../db/queries/feeds.js";
import { readConfig } from "../config.js";

export async function handlerFollow(url: string) {
    const config = await readConfig();
    const currentUsername = config.currentUserName;

    if (!currentUsername) {
        console.error("No user logged in.");
        return 1;
    }

    const user = await getUserByName(currentUsername);
    if (!user) return console.error("User not found"), 1;

    const feed = await getFeedByUrl(url);
    if (!feed) return console.error("Feed not found"), 1;

    const follow = await createFeedFollow(user.id, feed.id);
    console.log(`User ${follow.user} is now following feed: ${follow.feed}`);
    return 0;
}
