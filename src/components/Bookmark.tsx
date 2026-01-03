import { getDomain } from "../utils/others"

interface BookmarkProps {
  url: string
  title: string
}

function Bookmark({ url, title }: BookmarkProps) {
  return (
    <a className="w-16 flex flex-col items-center cursor-pointer" href={url}>
      <img
        src={`https://favicon.im/${getDomain(url)}?larger=true`}
        alt={title}
        className="w-14 h-14 bg-white rounded-xl"
      />
      <span
        className="w-full mt-2 text-center text-white truncate drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]"
        title={title}>
        {title}
      </span>
    </a>
  )
}

export default Bookmark
