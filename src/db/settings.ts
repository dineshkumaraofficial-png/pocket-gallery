
import { eq } from "drizzle-orm";
import { getDatabase } from "./database";
import { settings } from "./schema";

export interface AppSettings {
  highContrast: boolean;
  dataSaver: boolean;
}

export async function getSettings(): Promise<AppSettings> {
  const db = await getDatabase();

  const result = await db
    .select()
    .from(settings)
    .where(eq(settings.id, 1))
    .get();

  return {
    highContrast: result?.highContrast ?? false,
    dataSaver: result?.dataSaver ?? false,
  };
}

export async function saveSettings(
  values: AppSettings
): Promise<void> {
  const db = await getDatabase();

  await db
    .insert(settings)
    .values({
      id: 1,
      ...values,
    })
    .onConflictDoUpdate({
      target: settings.id,
      set: values,
    })
    .run();
}
