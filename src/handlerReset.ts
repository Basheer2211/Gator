import { CommandHandler } from "./commands.js";
import { deleteAllUsers } from "./db/queries/users.js";


export async function handlerReset(): Promise<number> {
    try {
        await deleteAllUsers();
        console.log("Database reset successfully.");
        return 0;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error resetting database:", error.message);
            return 1;
        }
        return 1;
    }
}