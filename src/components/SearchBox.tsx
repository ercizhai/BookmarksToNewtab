import { useState } from "react"
import BaiDuIcon from "react:../images/baidu.svg"
import BingIcon from "react:../images/bing.svg"
import GoogleIcon from "react:../images/google.svg"
import SearchIcon from "react:../images/search.svg"

import { useStorage } from "@plasmohq/storage/hook"

function SearchBox() {
  const [query, setQuery] = useState("")
  const [openSelect, setOpenSelect] = useState(false)
  const [searchEngine, setSearchEngine] = useStorage("searchEngine", (v) =>
    v === undefined ? "bing" : v
  )

  const switchSearchEngine = (engine: string) => {
    setSearchEngine(engine)
    setOpenSelect(false)
  }
  const SearchEngineIcon = () => {
    switch (searchEngine) {
      case "google":
        return (
          <GoogleIcon
            className="w-8 h-8 cursor-pointer"
            onClick={() => setOpenSelect(!openSelect)}
          />
        )
      case "bing":
        return (
          <BingIcon
            className="w-8 h-8 cursor-pointer"
            onClick={() => setOpenSelect(!openSelect)}
          />
        )
      case "baidu":
        return (
          <BaiDuIcon
            className="w-8 h-8 cursor-pointer"
            onClick={() => setOpenSelect(!openSelect)}
          />
        )
      default:
        return null
    }
  }
  const search = (query: string) => {
    if (!query) return
    switch (searchEngine) {
      case "google":
        window.location.href = `https://www.google.com/search?q=${query}`
        break
      case "bing":
        window.location.href = `https://www.bing.com/search?q=${query}`
        break
      case "baidu":
        window.location.href = `https://www.baidu.com/s?wd=${query}`
        break
      default:
        break
    }
  }

  return (
    <div className="w-1/2 h-14 flex justify-between items-center bg-white/60 rounded-full">
      <div className="relative w-14 h-full flex justify-center items-center">
        <SearchEngineIcon />
        <div
          className={`${openSelect ? "block" : "hidden"} absolute top-16 left-1/2 -translate-x-1/2 w-16 p-1 bg-white/60 rounded-lg flex flex-col items-center`}>
          <i className="w-0 h-0 border-x-8 border-b-8 border-x-transparent border-b-white/60 absolute -top-2 left-1/2 -translate-x-1/2" />
          <div
            className={`flex items-center gap-2 p-1 cursor-pointer rounded ${searchEngine === "google" ? "bg-sky-400/60" : ""}`}
            onClick={() => switchSearchEngine("google")}>
            <GoogleIcon className="w-4 h-4" />
            <span>谷歌</span>
          </div>
          <div
            className={`flex items-center gap-2 p-1 cursor-pointer rounded ${searchEngine === "bing" ? "bg-sky-400/60" : ""}`}
            onClick={() => switchSearchEngine("bing")}>
            <BingIcon className="w-4 h-4" />
            <span>必应</span>
          </div>
          <div
            className={`flex items-center gap-2 p-1 cursor-pointer rounded ${searchEngine === "baidu" ? "bg-sky-400/60" : ""}`}
            onClick={() => switchSearchEngine("baidu")}>
            <BaiDuIcon className="w-4 h-4" />
            <span>百度</span>
          </div>
        </div>
      </div>
      <div className="flex-1">
        <input
          type="text"
          placeholder="输入以搜索"
          className="w-full h-full bg-transparent outline-none text-xl"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && query) {
              e.preventDefault()
              search(query)
            }
          }}
        />
      </div>
      <div className="w-14 h-full flex justify-center items-center">
        <SearchIcon
          className="w-8 h-8 cursor-pointer"
          onClick={() => search(query)}
        />
      </div>
    </div>
  )
}

export default SearchBox
