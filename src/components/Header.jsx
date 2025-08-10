import { Link, NavLink } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";

const Header = () => {
    return (
        <header>
            <Link className="title-page" to="/">#VANLIFE</Link>
            <nav className="nav-header">
                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    About
                </NavLink>
                <NavLink
                    to="/vans"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Vans
                </NavLink>
                <NavLink
                    to="/host"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Host
                </NavLink>
                <NavLink
                    to="/login"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    <FaRegUser className="user-icon" />
                </NavLink>
            </nav>
        </header>
    )
}

export default Header;