import { useEffect, useState } from 'react'
import { getGifts } from '../api'

export default function GiftsPage() {
  // 1. Создаём память для списка (пока пусто)
  const [gifts, setGifts] = useState([])

  // 2. Один раз при открытии страницы грузим данные с сервера
  useEffect(() => {
    async function loadGifts() {
      const data = await getGifts()
      setGifts(data)
    }

    loadGifts()
  }, [])

  // 3. Превращаем каждый объект из массива gifts в карточку на экране
  return (
    <div>
      {gifts.map((gift) => (
        <div key={gift.id} className="card">
          <h3 className="card__title">{gift.title}</h3>
          <p className="card__text">{gift.description}</p>
        </div>
      ))}
    </div>
  )
}