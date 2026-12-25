import type { APIRoute } from "astro";
import report from "../../../data/legal-retrieval-report.json";

// 机器可读的检索评测快照：与 /reports/legal-retrieval/ 页面同一份数据源。
// 法律领域解决方案管理看板（lawbench /solution）按此 URL 拉取，避免从 HTML 里抠数字。
export const GET: APIRoute = () =>
  new Response(JSON.stringify(report, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });