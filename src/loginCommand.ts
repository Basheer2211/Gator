import { getUserByName } from "./db/queries/users.js";
import { setUser } from "./config.js";
import { CommandHandler } from "./commands.js";

export const handlerLogin: CommandHandler = async ( ...args) => {
    if (args.length === 0) {
        console.error("login command expects a username");
        process.exit(1); // ÎÑæÌ ÚäÏ ÚÏã ÅÚØÇÁ ÇÓã
    }

    const name = args[0];

    try {
        const existingUser = await getUserByName(name);
        if (!existingUser) {
            console.error(`User '${name}' does not exist! You cannot login.`);
            process.exit(1); // İÔá ÊÓÌíá ÇáÏÎæá
        }

        setUser(name);
        console.log(`the user has been set ${name}`);
        process.exit(0); // äÌÇÍ ÊÓÌíá ÇáÏÎæá
    } catch (err) {
        console.error("Error during login:", err);
        process.exit(1); // Ãí ÎØÃ íÚØí exit code = 1
    }
};
