import { useEffect, useState } from "react"

import Bookmark from "./components/Bookmark"
import DateTime from "./components/DateTime"
import SearchBox from "./components/SearchBox"
import { filterBookmarks, getAllBookmarksFromBar } from "./utils/bookmark"
import { getTodayBackground } from "./utils/others"

import "./style.css"

function NewTab() {
  const [bookmarks, setBookmarks] = useState<
    chrome.bookmarks.BookmarkTreeNode[]
  >([])
  useEffect(() => {
    getAllBookmarksFromBar().then((result) => {
      setBookmarks(filterBookmarks(result))
    })
  })

  return (
    <div
      style={{ backgroundImage: `url(${getTodayBackground()})` }}
      className="h-screen overflow-hidden bg-cover bg-no-repeat bg-center">
      <div className="w-full mt-12 flex justify-center">
        <DateTime />
      </div>
      <div className="w-full mt-8 flex justify-center">
        <SearchBox />
      </div>
      <div className="w-full mt-8 flex justify-center">
        <div className="max-w-[80%] min-w-[60%] max-h-[40vh] p-4 flex flex-wrap gap-6">
          {bookmarks.map((bookmark) => (
            <Bookmark
              key={bookmark.id}
              url={bookmark.url}
              title={bookmark.title}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default NewTab
