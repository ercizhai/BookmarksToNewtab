import { useEffect, useState } from "react"

function DateTime() {
  const day = ["日", "一", "二", "三", "四", "五", "六"]
  const [date, setDate] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 1000)
    return () => {
      clearInterval(timer)
    }
  }, [])

  return (
    <div className="flex flex-col items-center">
      <p className="text-6xl text-white font-bold">
        {date.getHours().toString().padStart(2, "0")}
        <span className="relative -top-[0.1em]"> : </span>
        {date.getMinutes().toString().padStart(2, "0")}
      </p>
      <p className="text-xl text-white">
        <span>
          {date.getFullYear()}-{date.getMonth() + 1}-{date.getDate()}
        </span>
        &emsp;
        <span>周{day[date.getDay()]}</span>
      </p>
    </div>
  )
}

export default DateTime
