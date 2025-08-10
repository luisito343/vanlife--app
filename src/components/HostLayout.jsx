import { Outlet, NavLink } from "react-router-dom";

export default function HostLayout() {
    return (
        <>
            <nav className="host-nav">
                <NavLink
                    to="."
                    end
                    className={({ isActive }) =>
                        isActive ? "host-link active" : "host-link"
                    }
                >
                    Dashboard
                </NavLink>
                <NavLink
                    to="income"
                    className={({ isActive }) =>
                        isActive ? "host-link active" : "host-link"
                    }
                >
                    Income
                </NavLink>
                <NavLink
                    to="vans"
                    className={({ isActive }) =>
                        isActive ? "host-link active" : "host-link"
                    }
                >
                    Vans
                </NavLink>
                <NavLink
                    to="reviews"
                    className={({ isActive }) =>
                        isActive ? "host-link active" : "host-link"
                    }
                >
                    Reviews
                </NavLink>
            </nav>
            <Outlet />
        </>
    );
}