import React from 'react'

type Props = {
  btn_ios?: string
  btn_Mac?: string
}

export default function Button({ btn_ios, btn_Mac }: Props) {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-4 mt-4">
      {btn_ios && (
        <button className="w-[300px] h-[40px] rounded-[20px] text-[azure] border-none
         bg-[var(--Strong-Cyan)] hover:opacity-80 transition cursor-pointer">
          {btn_ios}
        </button>
      )}

      {btn_Mac && (
        <button className="w-[300px] h-[40px] rounded-[20px] text-[azure] border-none
         bg-[var(--Light-Blue)] hover:opacity-80 transition cursor-pointer">
          {btn_Mac}
        </button>
      )}
    </div>
  )
}
