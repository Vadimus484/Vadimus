'use client'

import { useEffect, useState } from 'react'
import GameContainer from '@/components/GameContainer'

export default function Home() {
  const [isTelegramReady, setIsTelegramReady] = useState(false)
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).Telegram) {
      const tg = (window as any).Telegram.WebApp
      tg.ready()
      tg.expand()
      setIsTelegramReady(true)
    } else {
      setIsTelegramReady(true)
    }
  }, []) 
  if (!isTelegramReady) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh', 
        backgroundColor: '#ffeb3b', 
        color: '#000000', 
        fontSize: '18px', 
        fontWeight: 'bold'
      }}>
        Загрузка Telegram Mini App...
      </div>
    )
  }
  return (
    <GameContainer />
  )
}
