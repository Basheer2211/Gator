import type { Config } from "drizzle-kit";
import * as fs from "fs";
import * as path from "path";

const gatorConfigPath = path.resolve(".gatorconfig.json");
const gatorConfig = JSON.parse(fs.readFileSync(gatorConfigPath, "utf-8"));

export default {
    schema: "./src/schema.ts",
    out: "./src/db/migrations",
    dialect: "postgresql",
    dbCredentials: {
        url: gatorConfig.db_url,
    },
} satisfies Config;
