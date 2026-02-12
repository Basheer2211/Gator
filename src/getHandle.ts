import { CommandHandler } from "./commands.js";
import { getUsers } from "./db/queries/users.js";
import { readConfig } from "./config.js";

export const handlerUsers: CommandHandler = async () => {
    const allUsers = await getUsers();
    const config = readConfig();

    for (const user of allUsers) {
        if (user.name === config.currentUserName) {
            console.log(`* ${user.name} (current)`);
        } else {
            console.log(`* ${user.name}`);
        }
    }

    process.exit(0);
};
