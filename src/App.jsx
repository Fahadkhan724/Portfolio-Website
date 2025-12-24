import React, { useState } from 'react'
import './index.css'
import { buttons, data } from '../Data'
import pic1 from "./assets/pic1.jpg"

function App() {
  const [filter, setFilter] = useState("Home")

  const list = filter === "Home"
    ? data
    : data.filter((fill) => fill.category === filter)

  return (
    <>
      <div className="min-h-screen grid grid-cols-[300px_1fr] bg-[#0B0B0B]">

        <div className="bg-[#111111] text-[#E5E5E5] flex flex-col">

          <div className="p-10 border-b border-[#262626] flex justify-center">
            <img
              src={pic1}
              alt=""
              className="w-32 h-32 rounded-full object-cover hover:scale-105 transition-all duration-300 cursor-pointer"
            />
          </div>

          <div className="flex-1 p-4 space-y-1">
            {buttons.map((m, inde) => (
              <button
                key={inde}
                onClick={() => setFilter(m)}
                className={`w-full px-4 py-3 rounded-md text-left transition-all
                  ${filter === m
                    ? "bg-[#151515] text-[#DC2626] border-l-4 border-[#DC2626]"
                    : "text-[#9CA3AF] hover:bg-[#1A1A1A] hover:text-[#E5E5E5]"}
                `}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="p-4 text-xs text-[#6B7280] border-t border-[#262626]">
            © 2025 All rights reserved Made by Fahad Khan
          </div>
        </div>

        <div className="p-8 bg-[#0B0B0B]">
          <div className="max-w-6xl mx-auto space-y-6">
            {list.map((i) => (
              <div
                key={i.id}
                className="p-5 rounded-lg bg-[#151515] border border-[#262626] hover:border-[#DC2626] hover:duration-200 hover:transition-colors "
              >
                <h2 className="text-lg font-semibold text-[#E5E5E5]">
                  {i.title}
                </h2>
                <p className="text-sm text-[#9CA3AF] mt-1">
                  {i.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  )
}

export default App
