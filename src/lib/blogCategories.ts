const zhBlogCategories: Record<string, string> = {
  Comparison: "对比",
  "How-To": "教程",
  "Best Of": "榜单",
  Guide: "指南",
  Tutorial: "教程",
  News: "资讯",
};

export function zhBlogCategory(category: string): string {
  return zhBlogCategories[category] || category;
}
