import VansFilter from '../../components/VanFilter';
import VansList from './VansList';


export default function Vans() {
    return (
        <div className='vans-page'>
            <h1>Explore our van options</h1>
            <VansFilter />
            <VansList />
        </div>    
    )
}