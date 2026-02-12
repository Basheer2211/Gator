import { getUserByName, createFeed } from "../db/queries/feeds.js";
import { createFeedFollow } from "../db/queries/FeedFollow.js";
import type { Feed, User } from "../schema.js";
import { readConfig } from "../config.js";

function printFeed(feed: Feed, user: User) {
    console.log("Feed added successfully:");
    console.log(`ID: ${feed.id}`);
    console.log(`Name: ${feed.name}`);
    console.log(`URL: ${feed.url}`);
    console.log(`User: ${user.name}`);
    console.log(`Created at: ${feed.created_at}`);
    console.log(`Updated at: ${feed.updated_at}`);
}

export async function handlerAddFeed(...args: string[]): Promise<number> {
    if (args.length === 0) {
        console.error("Usage: addfeed <name> <url>");
        return 1;
    }

    let name: string;
    let url: string;

    if (args.length === 2) {
        [name, url] = args;
    } else if (args.length === 1) {
        name = args[0];
        url = "";
    } else {
        url = args[args.length - 1];
        name = args.slice(0, args.length - 1).join(" ");
    }

    if (!name) {
        console.error("Usage: addfeed <name> <url>");
        console.error("Error: Feed name is required");
        return 1;
    }

    if (!url || !url.startsWith("http")) {
        console.error("Usage: addfeed <name> <url>");
        console.error("Error: Valid URL is required");
        return 1;
    }

    try {
        const config = await readConfig();
        const currentUsername = config.currentUserName;

        if (!currentUsername) {
            console.error("No user logged in. Please login or register first.");
            return 1;
        }

        const user = await getUserByName(currentUsername);

        if (!user) {
            console.error(`User '${currentUsername}' not found in database.`);
            return 1;
        }

        const feed = await createFeed({
            name: name.trim(),
            url: url.trim(),
            user_id: user.id,
        });

        // ? „ «»⁄…  ·ﬁ«∆Ì… »⁄œ ≈‰‘«¡ «·‹ feed
        await createFeedFollow(user.id, feed.id);
        console.log(`User ${user.name} is now following feed: ${feed.name}`);

        printFeed(feed, user);
        return 0;

    } catch (error: any) {

        // duplicate key error (URL already exists)
        if (error?.cause?.code === "23505") {
            console.error("This feed URL already exists.");
            return 1;
        }

        console.error("Error creating feed:", error);
        return 1;
    }
}
