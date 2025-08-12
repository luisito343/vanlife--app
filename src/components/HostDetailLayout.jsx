import { useEffect, useState } from "react";
import { useParams, Link, NavLink, Outlet } from "react-router-dom";
import { getVanById } from "../api";

export default function HostVanDetailLayout() {
    const { id } = useParams();
    const [van, setVan] = useState(null);
    const [status, setStatus] = useState("loading"); // "loading" | "error" | "success"
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;
        setStatus("loading");
        setError(null);

        async function fetchVan() {
            try {
                const fetchedVan = await getVanById(id);
                console.log(fetchedVan);
                
                if (cancelled) return;
                setVan(fetchedVan);
                setStatus("success");
            } catch (err) {
                if (cancelled) return;
                setError(err);
                setStatus("error");
            }
        }

        fetchVan();
        return () => {
            cancelled = true;
        };
    }, [id]);

    if (status === "loading")
        return (
            <div className="host-van-detail-page">
                <p className="status-message">Loading...</p>
            </div>
        );

    if (status === "error")
        return (
            <div className="host-van-detail-page">
                <p className="status-message error">
                    Error cargando la van: {error?.message || "Desconocido"}
                </p>
                <Link to="/host/vans" className="host-van-detail-backlink">
                    &lt; Back to all vans
                </Link>
            </div>
        );

    if (!van)
        return (
            <div className="host-van-detail-page">
                <p className="status-message error">Van no encontrada.</p>
                <Link to="/host/vans" className="host-van-detail-backlink">
                    &lt; Back to all vans
                </Link>
            </div>
        );

    return (
        <div className="host-pages host-van-detail-page">
            <Link to="/host/vans" className="host-van-detail-backlink">
                &lt; Back to all vans
            </Link>

            <div className="host-van-detail-header">
                <div className="host-van-detail-image-wrapper">
                    <img
                        src={van.imageUrl}
                        alt={van.name}
                        loading="lazy"
                        className="host-van-detail-image"
                    />
                </div>
                <div className="host-van-detail-info">
                    <span
                        className={`host-van-detail-type ${van.type?.toLowerCase().replace(/\s+/g, "-") || ""
                            }`}
                    >
                        {van.type}
                    </span>
                    <div className="host-van-detail-name-price">
                        <h2 className="host-van-detail-name">{van.name}</h2>
                        <div className="host-van-detail-price">
                            ${van.price}/day
                        </div>
                    </div>
                </div>
            </div>

            <nav className="host-van-detail-nav" aria-label="Tabs">
                <NavLink
                    to="."
                    end
                    className={({ isActive }) =>
                        isActive
                            ? "host-van-detail-link active"
                            : "host-van-detail-link"
                    }
                >
                    Details
                </NavLink>
                <NavLink
                    to="pricing"
                    className={({ isActive }) =>
                        isActive
                            ? "host-van-detail-link active"
                            : "host-van-detail-link"
                    }
                >
                    Pricing
                </NavLink>
                <NavLink
                    to="photos"
                    className={({ isActive }) =>
                        isActive
                            ? "host-van-detail-link active"
                            : "host-van-detail-link"
                    }
                >
                    Photos
                </NavLink>
            </nav>

            <div className="host-van-detail-body">
                <Outlet context={{ van }} />
            </div>
        </div>
    );
}