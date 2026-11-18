/**
 * =============================================================================
 * CHỖ GẮN CỨNG API KEY DEEPSEEK DÙNG CHUNG CHO TOÀN BỘ WEBSITE NX NEXORA
 * =============================================================================
 *
 * File này dùng chung cho CẢ hai phía:
 *  - Frontend (`src/services/geminiService.ts`, Chatbot, Chẩn đoán ngành, Gợi ý trường, Tra cứu AI)
 *  - Backend Vercel & Local (`scripts/deepseek_config.mjs` -> mọi API /api/ai/* và /api/admissions/*)
 *
 * HƯỚNG DẪN SỬ DỤNG:
 *  ▶ Cách 1 (AN TOÀN NHẤT - Khuyên dùng khi repo GitHub đang ở chế độ Public):
 *    Giữ nguyên dòng bên dưới là '' (trống), rồi vào Vercel Dashboard -> Settings ->
 *    Environment Variables, thêm biến:
 *      DEEPSEEK_API_KEY = <key DeepSeek sk-... của bạn>
 *    (hoặc DAMINFINITE = <key DeepSeek sk-...>). Sau đó Redeploy.
 *    Khi đó toàn bộ công cụ vẫn chạy qua API backend trên Vercel mà KHÔNG bị lộ key ra F12
 *    và KHÔNG bị GitHub Secret Scanning chặn push.
 *
 *  ▶ Cách 2 (GẮN CỨNG TRỰC TIẾP VÀO CODE):
 *    Dán key DeepSeek của bạn (ví dụ: 'sk-xxxxxxxx...') vào giữa cặp dấu nháy '' ở dòng bên dưới:
 *      export const HARDCODED_DEEPSEEK_API_KEY = 'sk-...';
 *    Sau đó lưu file và commit/push lên GitHub.
 *    (Lưu ý: nếu repo GitHub là Public, hãy cẩn thận vì key gắn cứng trong src/ sẽ nằm trong
 *    bundle trình duyệt hoặc có thể bị GitHub Push Protection cảnh báo bảo mật).
 */
export const HARDCODED_DEEPSEEK_API_KEY = 'sk-7cb33fac1bb64ac38d3bddeb6c1fd6bc';
