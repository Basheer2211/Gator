import { readConfig } from "../config.js";
import { getUserByName } from "../db/queries/users.js";
import { getFeedFollowsForUser } from "../db/queries/FeedFollow.js";

export async function handlerFollowing() {
    const config = await readConfig();
    const currentUsername = config.currentUserName;
    if (!currentUsername) return console.error("No user logged in."), 1;

    const user = await getUserByName(currentUsername);
    if (!user) return console.error("User not found"), 1;

    const follows = await getFeedFollowsForUser(user.id);
    follows.forEach(f => console.log(f.feed_name));
    return 0;
}
