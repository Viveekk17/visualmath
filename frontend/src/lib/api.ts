import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/**
 * Axios instance configured for the VisualMath backend.
 */
const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── API Functions ──────────────────────────────────────

/** Health check */
export async function checkHealth() {
  const { data } = await api.get("/health");
  return data;
}

/** Get AI-powered hint for a formula */
export async function getHint(formula: string, context?: string) {
  const { data } = await api.post("/ai/hint", { formula, context });
  return data;
}

/** Get leaderboard data */
export async function getLeaderboard() {
  const { data } = await api.get("/leaderboard");
  return data;
}

/** Create or update user */
export async function upsertUser(username: string) {
  const { data } = await api.post("/users", { username });
  return data;
}

/** Update user XP */
export async function updateUserXP(username: string, xp: number) {
  const { data } = await api.patch(`/users/${username}/xp`, { xp });
  return data;
}

/** Record formula completion */
export async function completeFormula(
  username: string,
  formulaId: string,
  score: number
) {
  const { data } = await api.post(`/users/${username}/progress`, {
    formulaId,
    score,
  });
  return data;
}

export default api;
