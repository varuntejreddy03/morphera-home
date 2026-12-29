// Client payment details decoded from the supplied UPI QR (29 Dec 2026).
export const CONFIG = {
  UPI_ID: "9059878774@ibl",
  UPI_PAYEE_NAME: "GADDAM RAJMANI",
  UPI_QR_IMAGE: "/img/payment-qr.webp",
  // Product prices in INR.
  PRICE_ROUND: 999 as number | null,
  PRICE_SQUARE: 999 as number | null,
  // Amazon shape mapping confirmed by Varun (screenshot, 29 Dec 2026): link 1 = Round, link 2 = Square
  AMAZON_ROUND_URL: "https://amzn.in/d/08t26pxD",
  AMAZON_SQUARE_URL: "https://amzn.in/d/0hBZ9lzS",
  WHATSAPP: "919059878774",
};
export const upiReady = () => !CONFIG.UPI_ID.startsWith("REPLACE");
