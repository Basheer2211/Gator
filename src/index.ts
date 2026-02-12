import { runCommand } from "./CommandHandler.js";
import { CommandsRegistry, registerCommand } from "./registerCommand.js";
import { handlerRegister } from "./handleRegister.js";
import { handlerReset } from "./handlerReset.js";
import { handlerLogin } from "./loginCommand.js";
import { handlerUsers } from "./getHandle.js";
import { fetchFeed } from "./fetchFeed.js";
import { handlerAddFeed } from "./commands/addfeed.js";
import { handlerUnfollow } from "./handlerUnfollow.js";
import { handlerFeeds } from "./commands/feedsList.js";
import { handlerFollow } from "./commands/followCommands.js";
import { handlerFollowing } from "./commands/ following.js"; //  √ﬂœ „‰ „”«— «·„·› ’ÕÌÕ

const registry: CommandsRegistry = {};

//  ”ÃÌ· √Ê«„— CLI

registry["reset"] = handlerReset;
registry["users"] = handlerUsers;
registry["agg"] = async () => {
    const feed = await fetchFeed("https://www.wagslane.dev/index.xml");
    console.log(JSON.stringify(feed, null, 2));
    return 0;
};

registerCommand(registry, "unfollow", handlerUnfollow);
registerCommand(registry, "login", handlerLogin);
registerCommand(registry, "register", handlerRegister);
registerCommand(registry, "addfeed", handlerAddFeed);
registerCommand(registry, "feeds", handlerFeeds);
registerCommand(registry, "follow", handlerFollow);
registerCommand(registry, "following", handlerFollowing);

async function main(): Promise<void> {
    const rawArgs = process.argv.slice(2);

    if (rawArgs.length === 0) {
        console.error("No command provided");
        process.exit(1);
    }

    const commandName = rawArgs[0];
    const args = rawArgs.slice(1);

    // «· Õﬁﬁ „‰ √„— login
    if (commandName === "login" && args.length === 0) {
        console.error("login command expects a username");
        process.exit(1);
    }

    try {
        const exitCode = await runCommand(registry, commandName, ...args);
        // ? «” Œœ„ default value · Ã‰» √Ì void
        process.exit(exitCode);
    } catch (err) {
        console.error("Error running command:", err);
        process.exit(1);
    }
}

main();
