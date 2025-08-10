import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="not-found">
            <h1 className="title-page">Sorry the page you were looking for was not found</h1>
            <Link to="/" className="back-to-home">Go Back Home</Link>
        </div>
    );
}