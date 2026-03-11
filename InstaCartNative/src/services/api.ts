import { Budgets } from "../components/MacroBudget";

const API_BASE_URL = "https://createinstacartorder-hiicfaa6vq-uc.a.run.app";
const DEFAULT_TIMEOUT_MS = 90000; // 90s – Gemini may take a while

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(() => resolve(), ms);
  });
}

async function postJsonWithTimeout<T>(url: string, body: unknown, timeoutMs: number): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        // Avoid any odd caching between attempts
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new Error(`HTTP ${response.status}: ${text}`);
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timeoutId);
  }
}

export const createOrder = async (naturalLanguageQuery: string, budgets?: Budgets) => {
  const payload = { naturalLanguageQuery, budgets };

  let lastError: unknown = null;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await postJsonWithTimeout(API_BASE_URL, payload, DEFAULT_TIMEOUT_MS);
    } catch (error: any) {
      lastError = error;
      console.warn(`createOrder attempt ${attempt} failed:`, error?.message ?? error);
      if (attempt < 2) {
        await sleep(800); // brief backoff before retry
      }
    }
  }

  console.error("Error creating order:", (lastError as any)?.message ?? lastError);
  throw lastError;
};
