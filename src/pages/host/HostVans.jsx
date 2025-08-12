import { useEffect, useState} from 'react';
import { Link } from 'react-router-dom';
import { getHostVansByHostId } from "../../api"

export default function HostVans() {

    const [vans, setVans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchVans() {
            try {
                const response = await getHostVansByHostId()
                console.log(response)
                if (!response) {
                    throw new Error('No info available');
                }
                setVans(response);
            } catch (error) {
                setError(error);
            }
            finally {
                setLoading(false);
            }
        }

        fetchVans();
    }, [])

    if (loading) return <p style={{color:"black"}}>Loading...</p>
    if (error) return <p style={{color:"black"}}>Error loading vans: {error.message}</p>;
    return (
        <div className='host-pages host-vans-page'>
            <h1>Your listed vans</h1>
            <div className="host-vans-list">
                {vans.map(van => (
                    <div key={van.id} className="host-van-tile">
                        <img src={van.imageUrl} alt={van.name} className="host-van-img" />
                        <div>
                            <Link to={`/host/vans/${van.id}`} className="host-van-link">
                                <h3>{van.name}</h3>
                            </Link>
                            <p>${van.price}/day</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}   