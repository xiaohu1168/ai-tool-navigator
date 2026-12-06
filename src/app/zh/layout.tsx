import Link from "next/link";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function ZhLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-amber-50 border-b border-amber-200 text-amber-800 text-sm py-2 text-center">
        中文内容正在翻译中，工具描述和博客暂时显示英文原文。
      </div>
      <TooltipProvider>{children}</TooltipProvider>
      <Toaster />
    </>
  );
}
