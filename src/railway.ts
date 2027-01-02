import { canExplore, log, type Game } from "./game.ts"

export type Line = "sea" | "sky"
export type Railway = {
  stage: "ticket" | "carton" | "choose" | "depart" | "home" | "done"
  line?: Line
  stamps: Line[]
}
export type RailItem = "ticket" | "carton" | "fishPin" | "starPin" | "train"
export type RailAction = RailItem | "start" | "stamp" | "another"

export function railVisible(r: Railway, item: RailItem) {
  switch (item) {
    case "ticket":
    case "carton": return r.stage === item
    case "fishPin": return r.stage === "choose" && !r.stamps.includes("sea")
    case "starPin": return r.stage === "choose" && !r.stamps.includes("sky")
    case "train": return !!r.line
  }
}

export const stations = { sea: "Vịnh Cá Bay", sky: "Đồi Sao Rơi" }

export function playRail(g: Game, action: RailAction) {
  const cat = g.cat
  if (!cat || !canExplore(cat)) return false
  const r = cat.railway
  if (!r) {
    if (action !== "start") return false
    cat.railway = { stage: "ticket", stamps: [] }
    return true
  }
  if (action === "start") return false
  if (action === "another") {
    if (r.stage !== "done" || r.stamps.length !== 1) return false
    r.stage = "choose"
    delete r.line
    return true
  }
  if (action === "stamp") {
    if (r.stage !== "home" || !r.line || r.stamps.includes(r.line)) return false
    r.stamps.push(r.line)
    r.stage = "done"
    log(g, r.line === "sea"
      ? "Tàu giấy ghé Vịnh Cá Bay. " + cat.name + " giữ vé cho cả hai bằng một dấu chân."
      : "Đến Đồi Sao Rơi, " + cat.name + " nhường cho mình ngôi sao cuối cùng.")
    return true
  }
  if (!railVisible(r, action)) return false
  if (action === "ticket") r.stage = "carton"
  else if (action === "carton") r.stage = "choose"
  else if (action === "train") {
    if (r.stage !== "depart") return false
    r.stage = "home"
  } else {
    r.line = action === "fishPin" ? "sea" : "sky"
    r.stage = "depart"
  }
  return true
}
