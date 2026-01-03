export function getDomain(url: string) {
  const domain = new URL(url).hostname
  return domain.replace(/^www\./, "")
}

export function getTodayBackground() {
  const screenWidth = window.screen.width
  const size = screenWidth > 1920 ? "UHD" : "FHD"
  const date = new Date()
  const dateStr = `${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, "0")}${date.getDate().toString().padStart(2, "0")}`
  return `https://dailybing.com/show/${dateStr}/zh-cn/${size}.html`
}
