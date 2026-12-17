import { NavLink, Link, Outlet } from 'react-router'

export default function Layout() {
    return (
        <div className="app">
            <header className="header">
                <Link to='/gifts' className='header__logo'>
                🎅Мастерская Деда Мороза
                </Link>

                <nav className='nav'>
                    <NavLink to='/gifts' className='nav__link'>
                        Подарки
                    </NavLink>

                    <NavLink to='/recipients' className='nav__link'>
                        Получатели
                    </NavLink>

                    <button className='theme-toggle'>🌙</button>
                </nav>
            </header>
            <main className='main'>
                <Outlet />
            </main>
        </div>
    )
}