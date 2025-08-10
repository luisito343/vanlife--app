export default function Home() {
    
    return (
        <>
            <div className="home-page">
                <section className="hero">
                    <h1>You got the travel plans, we got the travel vans.</h1>
                    <p>
                        Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.
                    </p>
                    <button onClick={() => {
                        window.location.href = "/vans";
                    }}>Find Your Van</button>
                </section>
            </div>
        </>
    );
}