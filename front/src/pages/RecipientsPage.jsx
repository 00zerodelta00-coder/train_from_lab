import { useEffect, useState } from "react"
import { delRecipient, getRecipients } from "../api"
import { Link } from "react-router"
import Loading from "../components/Loading"

export default function RecipientsPage() {
    const [recipients, setRecipients] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadRecipients() {
            try {
                const data = await getRecipients()
                setRecipients(data)
            } finally {
                setLoading(false)
            }
        }
        loadRecipients()
    }, [])

    async function handleDelete(id) {
        if (!window.confirm('Удалить дружбана?')) return
        await delRecipient(id)
        setRecipients((prev) => prev.filter((recipient) => recipient.id !== id))
    }
    return (
        <>
            <div className="page-head">
                <h1 className="page-title">Получатели</h1>
                <Link to='/recipients/edit' className="btn btn--primary">
                    + Новый получатель
                </Link>
            </div>
            {loading ? (
                <Loading />
            ) : recipients.length === 0 ? (
                <div className="empty">Получателей нет</div>
            ) : ( 
                <ul className="list">
                    {recipients.map((recipient) => (
                        <li key={recipient.id} className="card">
                            <div className="card__row">
                                <div>
                                    <h3 className="card__title">{recipient.name},</h3>
                                    {recipient.wish.length > 0 ? <p className="card__text">Мечтает {recipient.wish}</p> : null}
                                </div>

                                <div className="card__actions">
                                    <Link to={`/recipients/${recipient}/edit`} className="btn">Изменить</Link>
                                    <button
                                        className="btn btn--danger"
                                        type="button"
                                        onClick={() => handleDelete(recipient.id)}
                                    >
                                        Удалить
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </>
    )
}