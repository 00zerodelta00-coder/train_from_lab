import { useEffect, useState } from "react";
import { delGift, getGifts, getRecipients } from "../api";
import { Link } from "react-router";
import Loading from "../components/Loading";

export default function GiftsPage() {
    const [gifts, setGifts] = useState([])
    const [loading, setLoading] = useState(true)
    const [recipients, setRecipients] = useState ([])

    useEffect(() => {
        async function loadData() {
            try {
                const giftsData = await getGifts()
                const recipientsData = await getRecipients()
                setGifts(giftsData)
                setRecipients(recipientsData)
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [])

    async function handleDelete(id) {
        if (!window.confirm('Удалить подарок?')) return
        await delGift(id)
        setGifts((prev) => prev.filter((gift) => gift.id !== id))
    }

    function getRecipientName(recipientId){
        const found = recipients.find((r) => r.id === recipientId)
        return found ? `${found.name}, ${found.city}` : 'Не указали'
    }

    return (
        <>
            <div className="page-head">
                <h1 className="page-title">Подарки</h1>
                <Link to='/gifts/new' className="btn btn--primary">
                    + Новый подарок
                </Link>
            </div>

            {loading ? (
                <Loading />
            ) : gifts.length === 0 ? (
                <div className="empty">Подарков пока нет</div>
            ) : (
                <ul className="list">
                    {gifts.map((gift) => (
                        <li key={gift.id} className="card">
                            <h3 className="card__title">{gift.title || gift.name}</h3>
                            <p className="card__text">{gift.description}</p>

                            <div className="card__row">
                                <span>Получатель: {getRecipientName(gift.recipientId)}</span>
                                <span
                                    className={`status ${gift.status === 'упакован' ? 'status--done' : 'status--work'
                                        }`}
                                >
                                    {gift.status}

                                </span>
                            </div>
                            <div className="card__actions">
                                        <Link to={`/gifts/${gift.id}/edit`} className="btn">
                                        Изменить
                                        </Link>
                                        <button
                                        className="btn btn--danger"
                                        type="button"
                                        onClick={() => handleDelete(gift.id)}
                                        >
                                            Удалить
                                        </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </>
    )
}