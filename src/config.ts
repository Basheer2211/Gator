import * as fs from "fs";
import * as path from "path";
import * as os from "os";
export type Config = {
    dbUrl: string;
    currentUserName?: string;
};

type RawConfig = {
    db_url: string;
    current_user_name?: string;
};

export function readConfig(): Config {
    const fileContents = fs.readFileSync(getConfigFilePath(), "utf-8");
    const rawConfig: RawConfig = JSON.parse(fileContents);
    return {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name,
    };
}

export function setUser(userName: string): void {
    const fileContents = fs.readFileSync(getConfigFilePath(), "utf-8");
    const rawConfig: RawConfig = JSON.parse(fileContents);

    rawConfig.current_user_name = userName;

    fs.writeFileSync(getConfigFilePath(), JSON.stringify(rawConfig, null, 2));
}

function getConfigFilePath(): string {
    return path.join(os.homedir(), ".gatorconfig.json");
}

function writeConfig(cfg: Config): void {
    fs.writeFileSync(getConfigFilePath(), JSON.stringify(cfg, null, 2));
}
