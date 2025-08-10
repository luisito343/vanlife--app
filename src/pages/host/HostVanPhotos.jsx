import { useOutletContext } from "react-router-dom";

export default function HostVanPhotos() {
    const { van } = useOutletContext();
    console.log("currentVan", van);
    return (
        <section className="host-van-photos">
            <img src={van.imageUrl} alt={van.name} />
        </section>
    );
}