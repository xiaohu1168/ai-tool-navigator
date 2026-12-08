"use client";
import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ZhSubmitPage() {
  const [form, setForm] = useState({ name: "", url: "", description: "", category_id: "coding", price: "", tags: "", email: "", website: "" });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (data.success) { setStatus("success"); setForm({ name: "", url: "", description: "", category_id: "coding", price: "", tags: "", email: "", website: "" }); }
      else { setStatus("error: " + (data.error || "未知错误")); }
    } catch { setStatus("error: 网络错误"); }
    setLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl mx-auto px-3 md:px-4 py-8 md:py-12">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">提交工具</h1>
        <p className="text-muted-foreground mb-8">帮助我们完善 AI 工具目录。</p>
        {status === "success" && <div className="mb-6 p-4 rounded-lg bg-green-50 text-green-700 border border-green-200">工具提交成功！我们将在 24 小时内审核。</div>}
        {status.startsWith("error") && <div className="mb-6 p-4 rounded-lg bg-red-50 text-red-700 border border-red-200">{status.replace(/^error:\s*/, "")}</div>}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div><label className="block text-sm font-medium mb-1">工具名称 *</label><input name="name" required value={form.name} onChange={handleChange} className="w-full px-3 py-2 border border-border rounded-lg text-sm" placeholder="例如 Cursor" /></div>
          <div><label className="block text-sm font-medium mb-1">网站网址 *</label><input name="url" required type="url" value={form.url} onChange={handleChange} className="w-full px-3 py-2 border border-border rounded-lg text-sm" placeholder="https://cursor.sh" /></div>
          <div>
            <label className="block text-sm font-medium mb-1">你的邮箱 <span className="text-muted-foreground font-normal">（可选）</span></label>
            <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full px-3 py-2 border border-border rounded-lg text-sm" placeholder="you@example.com" />
            <p className="text-xs text-muted-foreground mt-1">仅用于就本次提交与你联系。</p>
          </div>
          <div><label className="block text-sm font-medium mb-1">描述 *</label><textarea name="description" required value={form.description} onChange={handleChange} rows={3} className="w-full px-3 py-2 border border-border rounded-lg text-sm" placeholder="简短描述" /></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium mb-1">分类 *</label><select name="category_id" value={form.category_id} onChange={handleChange} className="w-full px-3 py-2 border border-border rounded-lg text-sm"><option value="coding">编码</option><option value="writing">写作</option><option value="design">设计</option><option value="seo">SEO</option><option value="marketing">营销</option><option value="devops">DevOps</option><option value="productivity">效率</option><option value="voice">语音</option><option value="video">视频</option><option value="analytics">数据分析</option><option value="education">教育</option><option value="customer-service">客服</option></select></div>
            <div><label className="block text-sm font-medium mb-1">价格</label><input name="price" value={form.price} onChange={handleChange} className="w-full px-3 py-2 border border-border rounded-lg text-sm" placeholder="免费" /></div>
          </div>
          <div><label className="block text-sm font-medium mb-1">标签（用逗号分隔）</label><input name="tags" value={form.tags} onChange={handleChange} className="w-full px-3 py-2 border border-border rounded-lg text-sm" placeholder="编码, ai, 编辑器" /></div>
          {/* 蜜罐：真人看不到，机器人会填 */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
            <label htmlFor="zh-website">Website</label>
            <input id="zh-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 btn-solid">{loading ? "提交中..." : "提交工具"}</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
