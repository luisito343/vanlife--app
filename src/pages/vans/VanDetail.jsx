import { useState, useEffect } from 'react';
import { useParams, useLocation } from "react-router-dom";
import backImg from '../../assets/Back.png';
import NotFound from '../../components/NotFound';
import { getVanById } from '../../api';

export default function VanDetail() {
    const { id } = useParams();
    
    const [van, setVan] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const location = useLocation();
    const search = location.search;
    const type = new URLSearchParams(search).get("type");

    const verifyType = (type) => {
        if (type === "simple" || type === "luxury" || type === "rugged") {
            return type;
        } else {
            return "All";
        }
    };
    const backToType = verifyType(type);
    
    const backToVans = `Back to ${backToType ? backToType.charAt(0).toUpperCase() + backToType.slice(1) : "All"} vans`;
    
    
    useEffect(() => {
            async function fetchVans() {
                try {
                    const response = await getVanById(id);
                    if (!response) {
                        throw new Error('No info Available');
                    }
                    console.log(response);
                    
                    setVan(response);
                } catch (error) {
                    
                    setError(error);
                } finally {
                    setLoading(false);
                }
            }
    
            fetchVans();
        },[id])

    if (loading) {
        return <h1 style={{color: 'black'}}>Loading...</h1>;
    }

    if (error) {
        return <NotFound />;
    }

    return (
        <div className="van-detail-container">
            {van && (
            <div className="van-detail-layout">
                <div className='back-to-back' onClick={() => window.history.back()}>
                    <img src={backImg} alt="Back" className="back-icon" />
                    <p>{backToVans}</p>
                </div>
                <img src={van.imageUrl} alt={`Foto de ${van.name}`} />

                <div className="van-info">
                    <h2>{van.name}</h2>
                    <p className="van-price">
                        <span className="price">${van.price}</span>
                        <span>/day</span>
                    </p>
                    <p>{van.description}</p>
                    <i className={`van-type ${van.type} selected`}>{van.type}</i>
                    <button className="rent-button">Rent this van</button>
                </div>
            </div>
        )}
        </div>
    );
}