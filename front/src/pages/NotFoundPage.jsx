import { Link } from "react-router"

export default function NotFoundPage(){
    return (
        <div className="not-found">
            <p className="not-found__code">❄️ 404</p>
            <p className="not-found__text">Эта страница затерялась в сугробе</p>
            <Link to='/gifts' className="btn btn--primary">На главную</Link>
        </div>
    )
}