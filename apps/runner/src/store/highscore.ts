import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "runner:highscore";

export async function loadHighscore(): Promise<number> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw === null) return 0;
    const parsed = parseInt(raw, 10);
    return isNaN(parsed) ? 0 : parsed;
  } catch {
    return 0;
  }
}

export async function saveHighscore(score: number): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, String(score));
  } catch {
    // storage failure is non-fatal
  }
}
