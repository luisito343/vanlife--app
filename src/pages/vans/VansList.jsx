import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import NotFound from '../../components/NotFound';
import getVans from '../../Api';

export default function VansList() {
    const [vans, setVans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchParams] = useSearchParams();

    // Get the type from search params
    const type = searchParams.get('type');
    

    useEffect(() => {
        async function fetchVans() {
            try {
                const data = await getVans();
                
                if (type) {
                    // Filter vans by type if type is specified
                    const filteredVans = data.filter(van => van.type === type);
                    setVans(filteredVans);
                } else {
                    // If no type is specified, use all vans
                    setVans(data);
                }
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        fetchVans();
    },[type])
    
    if (loading) return <p style={{color: 'black'}}> Loading...</p>
    if (error) return <NotFound />;
    
    return (
        <ul className='vans-list'>
            {vans.map(van => (
                <li key={van.id} className='van-card' >
                    <Link to={`/vans/${van.id}?type=${type ? type : "All"} `}>
                        <img src={van.imageUrl} alt={van.name} />
                        <div className='card-info'>
                            <div className='card-info-left'>
                                <h2>{van.name}</h2>
                                <i className={`van-type ${van.type} selected`}>{van.type}</i>
                            </div>
                            <p className='price'>${van.price} <span>/day</span></p>
                        </div>
                    </Link>
                </li>
            ))}
        </ul>
    );
}