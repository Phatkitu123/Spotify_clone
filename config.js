// Tự động detect URL hiện tại
function getCurrentURL() {
    if (typeof window !== "undefined") {
      return window.location.origin;
    }
    // Fallback URLs cho các trường hợp phổ biến
    return "http://127.0.0.1:5500";
  }
  
  // Spotify API Configuration
  const SPOTIFY_CONFIG = {
    CLIENT_ID: "6b5ba1a06e3840ddbedbe6686d91d9b6",
    CLIENT_SECRET: "b555b91a51ad4d06b0480c2a897b0879",
    get REDIRECT_URI() {
      return getCurrentURL();
    },
  };
  
  console.log(`
  🎵 SPORTIFY WEB PLAYER
  📝 Cấu hình:
  - Client ID: ${SPOTIFY_CONFIG.CLIENT_ID ? "✅" : "❌"}
  - Client Secret: ${SPOTIFY_CONFIG.CLIENT_SECRET ? "✅" : "❌"}
  - Redirect URI: ${SPOTIFY_CONFIG.REDIRECT_URI}
  `);