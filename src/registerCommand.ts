import { CommandHandler } from "./commands.js";
export type CommandsRegistry = {
    [key: string]: CommandHandler;
};

export async function registerCommand(
    registry: CommandsRegistry,
    cmdName: string,
    handler: CommandHandler): Promise < void> {

     registry[cmdName]=handler;
}
