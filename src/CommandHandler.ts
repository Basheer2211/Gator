import { CommandsRegistry } from "./registerCommand.js";

export async function runCommand(
    registry: CommandsRegistry,
    cmdName: string,
    ...args: string[]
): Promise<number> {
    const handler = registry[cmdName];

    if (!handler) {
        throw new Error(`Unknown command: ${cmdName}`);
    }

   // await handler(cmdName, ...args);
    const result = await handler(...args);

    return typeof result === "number" ? result : 0;
}


