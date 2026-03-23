declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        initData: string;
        ready: () => void;
        setHeaderColor?: (color: string) => void;
        MainButton?: {
          hide: () => void;
        };
      };
    };
  }
}

/**
 * Utility function to parse Telegram Web App data
 */
export function getTelegramWebApp() {
  if (typeof window !== "undefined" && window.Telegram?.WebApp) {
    return window.Telegram.WebApp;
  }
  return null;
}

/**
 * Get init data from Telegram
 */
export function getTelegramInitData(): string {
  const tg = getTelegramWebApp();
  return tg?.initData || "";
}

/**
 * Get user data from Telegram
 */
export function getTelegramUserData() {
  const tg = getTelegramWebApp();
  if (!tg) return null;

  try {
    const params = new URLSearchParams(tg.initData);
    const userStr = params.get("user");
    if (userStr) {
      return JSON.parse(decodeURIComponent(userStr));
    }
  } catch (error) {
    console.error("Failed to parse Telegram user data:", error);
  }
  return null;
}

/**
 * Check if running in Telegram Mini App
 */
export function isInTelegram(): boolean {
  return typeof window !== "undefined" && window.Telegram?.WebApp !== undefined;
}

/**
 * Set up Telegram Mini App
 */
export function initTelegramApp() {
  const tg = getTelegramWebApp();
  if (tg) {
    tg.ready();
    // Set app appearance
    if (tg.setHeaderColor) {
      tg.setHeaderColor("#0088cc");
    }
    // Hide main button initially
    if (tg.MainButton) {
      tg.MainButton.hide();
    }
  }
}

/**
 * Format number to display
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat().format(num);
}

/**
 * Format percentage
 */
export function formatPercentage(num: number, decimals = 1): string {
  return num.toFixed(decimals) + "%";
}

/**
 * Format date
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Truncate text
 */
export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + "...";
}

/**
 * Get initials from name
 */
export function getInitials(firstName?: string, lastName?: string): string {
  const first = firstName?.[0]?.toUpperCase() || "";
  const last = lastName?.[0]?.toUpperCase() || "";
  return first + last || "U";
}
