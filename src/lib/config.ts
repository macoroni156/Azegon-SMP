import fs from "fs/promises";
import path from "path";
import { defaultSiteConfig, SiteConfig, SiteConfigSchema } from "./site-config";

const CONFIG_PATH = path.join(process.cwd(), "data", "site-config.json");

async function fileExists(p: string) {
  try {
    await fs.stat(p);
    return true;
  } catch {
    return false;
  }
}

export async function loadSiteConfig(): Promise<SiteConfig> {
  if (!(await fileExists(CONFIG_PATH))) {
    await fs.mkdir(path.dirname(CONFIG_PATH), { recursive: true });
    await fs.writeFile(CONFIG_PATH, JSON.stringify(defaultSiteConfig, null, 2), "utf8");
    return defaultSiteConfig;
  }

  const raw = await fs.readFile(CONFIG_PATH, "utf8");
  const parsed = JSON.parse(raw) as unknown;
  return SiteConfigSchema.parse(parsed);
}

export async function saveSiteConfig(next: SiteConfig): Promise<void> {
  const validated = SiteConfigSchema.parse(next);
  await fs.mkdir(path.dirname(CONFIG_PATH), { recursive: true });
  await fs.writeFile(CONFIG_PATH, JSON.stringify(validated, null, 2), "utf8");
}

