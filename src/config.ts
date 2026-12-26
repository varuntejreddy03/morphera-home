// EDIT THESE when client shares them — one place only.
export const CONFIG = {
  // Client UPI ID for payment QR. Replace placeholder with real e.g. "morpherahome@okhdfcbank"
  UPI_ID: "REPLACE_WITH_CLIENT_UPI_ID",
  UPI_PAYEE_NAME: "Morphera Home",
  // Product prices in INR. null = "price confirmed on WhatsApp" (no invented price)
  PRICE_ROUND: null as number | null,
  PRICE_SQUARE: null as number | null,
  AMAZON_URL: "", // real Amazon listing URL when shared
  WHATSAPP: "919059878774",
};
export const upiReady = () => !CONFIG.UPI_ID.startsWith("REPLACE");
