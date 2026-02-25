"use client"

import { useEffect, useRef, useState } from "react"

export default function Home() {
  const fullText = "In a world full of noise..."
const [typedText, setTypedText] = useState("")

  const [started, setStarted] = useState(false)
  const [showSecond, setShowSecond] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  useEffect(() => {
  if (!started) return

  let i = 0
  const interval = setInterval(() => {
    setTypedText(fullText.slice(0, i))
    i++
    if (i > fullText.length) clearInterval(interval)
  }, 80)

  return () => clearInterval(interval)
}, [started])

  useEffect(() => {
    if (started) {
      const timer = setTimeout(() => setShowSecond(true), 2000)
      return () => clearTimeout(timer)
    }
  }, [started])

  const handleStart = () => {
    setStarted(true)
    if (audioRef.current) {
      audioRef.current.volume = 0.4
      audioRef.current.play()
    }
  }

  return (
    <main className="h-screen w-screen bg-black text-white flex items-center justify-center overflow-hidden">
      {/* Floating Hearts */}
<div className="absolute inset-0 pointer-events-none overflow-hidden">
  {[...Array(12)].map((_, i) => (
    <span
      key={i}
      className="absolute text-pink-400 opacity-70 animate-float"
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${i * 0.8}s`,
        fontSize: `${16 + Math.random() * 20}px`,
      }}
    >
      ❤️
    </span>
  ))}
</div>
      
      {/* 🎵 Background Music */}
      <audio ref={audioRef} src="/bg-music.mp3" loop />
      {/* Floating Hearts */}
<div className="pointer-events-none fixed inset-0 overflow-hidden">
  {Array.from({ length: 20 }).map((_, i) => (
    <span
      key={i}
      className="absolute animate-float-heart text-pink-500"
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 5}s`,
        fontSize: `${16 + Math.random() * 24}px`,
      }}
    >
      💖
    </span>
  ))}
</div>

      {!started ? (
        <div
          onClick={handleStart}
          className="text-2xl md:text-4xl cursor-pointer hover:scale-110 transition-transform duration-300"
        >
          Tap to Begin 💗
        </div>
      ) : (
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-light fade-in tracking-wide drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
  In a world full of noise…
</h1>

<h2 className="mt-4 text-xl md:text-2xl opacity-90 fade-in drop-shadow-[0_0_15px_rgba(255,105,180,0.8)]">
  — Rakshu 💖
</h2>

          {showSecond && (
            <p className="text-lg md:text-xl opacity-80 fade-in">
              you became my calm.
            </p>
          )}
          {showSecond && (
  <div className="mt-6 text-4xl animate-pulse">
    🌸 🌷 🌺 🌼
  </div>
)}
        </div>
      )}
    </main>
  )
}