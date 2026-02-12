import { createUser, getUserByName } from "./db/queries/users.js";
import { setUser } from "./config.js";
import { CommandHandler } from "./commands.js";

export const handlerRegister: CommandHandler = async ( ...args) => {
    if (args.length === 0) {
        console.error("register command expects a username");
        return 1;
    }

    const name = args[0];

    try {
        const existingUser = await getUserByName(name);
        if (existingUser) {
            console.error(`User '${name}' already exists!`);
            return 1;
        }

        const user = await createUser( name );
        setUser(name); // هذا مهم لتحديث المستخدم الحالي
        console.log(`User '${name}' created successfully!`);
        console.log(user);
        return 0;
    } catch (err) {
        console.error("Error creating user:", err);
        return 1;
    }
};
