export type AcademyGamification = {
  version: 1;
  xpByDay: Record<string, number>;
};

export const ACADEMY_GAMIFICATION_KEY = "aps-academy-gamification-v1";
export const DAILY_XP_GOAL = 20;

export function emptyGamification(): AcademyGamification {
  return { version: 1, xpByDay: {} };
}

export function readGamification(): AcademyGamification {
  if (typeof window === "undefined") return emptyGamification();
  try {
    const raw = window.localStorage.getItem(ACADEMY_GAMIFICATION_KEY);
    if (!raw) return emptyGamification();
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !("xpByDay" in parsed) || !parsed.xpByDay || typeof parsed.xpByDay !== "object") {
      return emptyGamification();
    }
    const xpByDay: Record<string, number> = {};
    for (const [day, value] of Object.entries(parsed.xpByDay)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(day) && typeof value === "number" && Number.isFinite(value) && value > 0) {
        xpByDay[day] = value;
      }
    }
    return { version: 1, xpByDay };
  } catch {
    return emptyGamification();
  }
}

export function awardAcademyXp(current: AcademyGamification, amount: number, date = new Date()): AcademyGamification {
  const day = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
  return {
    version: 1,
    xpByDay: { ...current.xpByDay, [day]: (current.xpByDay[day] ?? 0) + amount },
  };
}

export function getAcademyStats(progress: AcademyGamification, date = new Date()) {
  const today = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
  const yesterdayDate = new Date(date);
  yesterdayDate.setUTCDate(yesterdayDate.getUTCDate() - 1);
  const yesterday = [yesterdayDate.getUTCFullYear(), String(yesterdayDate.getUTCMonth() + 1).padStart(2, "0"), String(yesterdayDate.getUTCDate()).padStart(2, "0")].join("-");
  const activeDays = Object.keys(progress.xpByDay).filter((day) => progress.xpByDay[day] > 0).sort();
  let streak = 0;
  let cursor = activeDays.includes(today) ? today : yesterday;
  while (activeDays.includes(cursor)) {
    streak += 1;
    const previous = new Date(`${cursor}T00:00:00.000Z`);
    previous.setUTCDate(previous.getUTCDate() - 1);
    cursor = [previous.getUTCFullYear(), String(previous.getUTCMonth() + 1).padStart(2, "0"), String(previous.getUTCDate()).padStart(2, "0")].join("-");
  }
  return {
    totalXp: Object.values(progress.xpByDay).reduce((sum, value) => sum + value, 0),
    todayXp: progress.xpByDay[today] ?? 0,
    streak,
  };
}

export function saveGamification(progress: AcademyGamification) {
  try {
    window.localStorage.setItem(ACADEMY_GAMIFICATION_KEY, JSON.stringify(progress));
  } catch {
    // Learning still works when local storage is unavailable.
  }
}
