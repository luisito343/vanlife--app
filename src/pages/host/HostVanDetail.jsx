import { useOutletContext } from "react-router-dom";

export default function HostVanDetail() {
    const { van } = useOutletContext();

    return (
        <div className="host-van-detail-details">
            <div>
                <strong>Name:</strong> {van.name}
            </div>
            <div>
                <strong>Category:</strong> {van.type}
            </div>
            <div>
                <strong>Description:</strong> {van.description}
            </div>
            <div>
                <strong>Visibility:</strong> Public
            </div>
        </div>
    );
}