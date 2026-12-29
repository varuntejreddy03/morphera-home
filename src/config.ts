// EDIT THESE when client shares them — one place only.
export const CONFIG = {
  // Client UPI ID for payment QR. Replace placeholder with real e.g. "morpherahome@okhdfcbank"
  UPI_ID: "REPLACE_WITH_CLIENT_UPI_ID",
  UPI_PAYEE_NAME: "Morphera Home",
  // Product prices in INR. null = "price confirmed on WhatsApp" (no invented price)
  PRICE_ROUND: 999 as number | null,
  PRICE_SQUARE: 999 as number | null,
  // Amazon shape mapping confirmed by Varun (screenshot, 29 Dec 2026): link 1 = Round, link 2 = Square
  AMAZON_ROUND_URL: "https://amzn.in/d/08t26pxD",
  AMAZON_SQUARE_URL: "https://amzn.in/d/0hBZ9lzS",
  WHATSAPP: "919059878774",
};
export const upiReady = () => !CONFIG.UPI_ID.startsWith("REPLACE");
