import { getAllFeeds, type FeedWithUser } from "../db/queries/feeds.js";

export async function handlerFeeds(): Promise<number> {
    try {
        const feeds: FeedWithUser[] = await getAllFeeds();

        if (feeds.length === 0) {
            console.log("No feeds found.");
            return 0;
        }

        feeds.forEach(feed => {
            console.log("-----------------------------");
            console.log(`ID: ${feed.id}`);
            console.log(`Name: ${feed.name}`);
            console.log(`URL: ${feed.url}`);
            console.log(`User: ${feed.user.name}`);
            console.log(`Created at: ${feed.created_at}`);
            console.log(`Updated at: ${feed.updated_at}`);
        });
        console.log("-----------------------------");

        return 0;
    } catch (error) {
        console.error("Error fetching feeds:", error);
        return 1;
    }
}
