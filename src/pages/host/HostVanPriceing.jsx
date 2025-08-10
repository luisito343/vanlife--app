import { useOutletContext } from "react-router-dom";

export default function HostVanpriceing() {
    const { van } = useOutletContext();
    console.log("currentVan", van);
    
    return (
        <section className="host-van-pricing">
            <p>
                <strong>${van.price}</strong>/day
            </p>
        </section>
    );
}