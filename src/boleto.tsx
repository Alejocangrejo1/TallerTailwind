"use client"

import { useEffect, useRef } from "react"
import QRCode from "qrcode"

export default function BoardingPass() {
  const qrRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (qrRef.current) {
      QRCode.toCanvas(qrRef.current, "https://latamairlines.com/boarding/12345", {
        width: 140,
        margin: 0,
        color: {
          dark: "#000033",
          light: "#FFFFFF",
        },
      })
    }
  }, [])

  return (
    <main className="flex items-center justify-center min-h-screen bg-[#FF7F00] p-4">
      <article className="relative w-full max-w-3xl">
        <section className="bg-white rounded-xl overflow-hidden flex h-60">
          <figure className="p-4 flex-1 flex items-center justify-center">
            <canvas ref={qrRef} className="w-[140px] h-[140px]" />     
          </figure>

          <section className="p-4 flex-[2] border-l border-dashed border-gray-300 relative">
            <span className="absolute -left-3 -top-3 w-6 h-6 bg-[#FF7F00] rounded-full"></span>

            <header className="mb-4">
              <nav className="flex justify-between mb-1">
                <div>
                  <p className="text-[#000033] font-bold">Mumbai,</p>
                  <p className="text-[#000033] font-bold">India</p>
                </div>
                <div className="text-right">
                  <p className="text-[#000033] font-bold">Amsterdam,</p>
                  <p className="text-[#000033] font-bold">Netherlands</p>
                </div>
              </nav>

              <nav className="flex justify-between items-center">
                <span className="text-[#000033] text-5xl font-bold">BOM</span>
                <div className="flex-1 flex items-center justify-center relative">
                  <span className="absolute top-1/2 left-0 w-full border-t-2 border-dashed border-gray-800"></span>
                  <span className="relative px-2 bg-white z-10 text-gray-800 text-lg">✈</span>
                </div>

                <span className="text-[#000033] text-5xl font-bold">AMS</span>
              </nav>

              <nav className="flex justify-between mt-1">
                <time>
                  <p className="text-xs text-gray-500">
                    Wed, July 27<sup>th</sup>
                  </p>
                  <p className="text-xs text-gray-500">1:00 AM</p>
                </time>
                <time className="text-right">
                  <p className="text-xs text-gray-500">
                   Thu, July 27<sup>th</sup>
                  </p>
                  <p className="text-xs text-gray-500">8:30 AM</p>
                </time>
              </nav>
            </header>

            <footer className="grid grid-cols-5 gap-4 text-xs mt-8">
              <dl>
                <dt className="text-gray-500">Passenger</dt>
                <dd className="text-[#000033] font-bold">Nikita Sharma</dd>
              </dl>
              <dl>
                <dt className="text-gray-500">Seat</dt>
                <dd className="text-[#000033] font-bold">4A</dd>
              </dl> 
              <dl>
                <dt className="text-gray-500">Terminal</dt>
                <dd className="text-[#000033] font-bold">D</dd>
              </dl> 
              <dl>
                <dt className="text-gray-500">Gate</dt>
                <dd className="text-[#000033] font-bold">32</dd>
              </dl>
              <dl>
                <dt className="text-gray-500">Boarding</dt>
                <dd className="text-[#000033] font-bold">12:40 PM</dd>
              </dl>
            </footer>

            <span className="absolute -left-3 -bottom-3 w-6 h-6 bg-[#FF7F00] rounded-full"></span>
          </section>

          <aside className="bg-[#000033] text-white w-12 flex flex-col justify-between items-center py-6">
            <span className="transform -rotate-90 whitespace-nowrap text-xs text-gray-500 tracking-wider">
              Boarding Pass
            </span>
            <span className="transform -rotate-90 whitespace-nowrap text-xs font-bold"> Jet Airways ✈</span>
          </aside>
        </section>
      </article>
    </main>
  )
}