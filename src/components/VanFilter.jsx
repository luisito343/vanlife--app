import { NavLink, useLocation } from "react-router-dom"

export default function VansFilter() {
    const location = useLocation();

    function isTypeActive(type) {
        const params = new URLSearchParams(location.search);
        return params.get('type') === type;
    }

    return (
        <div className="van-filter">
            <nav className="filter-name">
                <NavLink
                    to="."
                    end
                    className={({ isActive }) =>
                        "nav-link" + (isActive && !location.search ? " active" : "")
                    }
                >
                    All
                </NavLink>
                <NavLink
                    to="?type=simple"
                    className={() =>
                        "nav-link" + (isTypeActive("simple") ? " active" : "")
                    }
                >
                    Simple
                </NavLink>
                <NavLink
                    to="?type=luxury"
                    className={() =>
                        "nav-link" + (isTypeActive("luxury") ? " active" : "")
                    }
                >
                    Luxury
                </NavLink>
                <NavLink
                    to="?type=rugged"
                    className={() =>
                        "nav-link" + (isTypeActive("rugged") ? " active" : "")
                    }
                >
                    Rugged
                </NavLink>
            </nav>
        </div>
    )
}