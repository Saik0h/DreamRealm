import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header className="w-full p-4 bg-gray-800 text-white flex justify-between items-center">
            <h1>DreamRealm</h1>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/feed">Feed</Link></li>
                    <li><Link to="/profile">Profile</Link></li>
                </ul>
            </nav>
        </header>)
}

export default Header