// 在首次绘制前恢复外观，不依赖社区连接或统计数据。
try {
  if (localStorage.getItem("usage.theme") === "club")
    document.documentElement.dataset.theme = "club";
} catch {
  // 存储不可用时仍允许本次窗口临时切换。
}
