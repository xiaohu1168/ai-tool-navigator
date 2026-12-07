/**
 * Google AdSense 配置
 * 环境变量可填 ca-pub-XXXX 或 pub-XXXX，统一规范化为 ca-pub-XXXX
 * （AdSense 脚本的 client 参数要求带 ca- 前缀）
 */
function normalizePubId(raw: string): string {
  const id = raw.trim();
  if (id.startsWith("ca-pub-")) return id;
  if (id.startsWith("pub-")) return `ca-${id}`;
  return id;
}

export const ADSENSE_PUB_ID = normalizePubId(
  process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || ""
);

// 广告单元 ID（可选，用于响应式广告）
export const ADSENSE_AD_SLOT = process.env.NEXT_PUBLIC_ADSENSE_AD_SLOT || "";

// 是否在开发环境显示广告（生产环境始终显示）
export const SHOW_ADS_IN_DEV = process.env.NEXT_PUBLIC_SHOW_ADS_IN_DEV === "true";

// 判断是否启用广告
export const isAdSenseEnabled = () => {
  return ADSENSE_PUB_ID.length > 0 && !ADSENSE_PUB_ID.includes("placeholder");
};