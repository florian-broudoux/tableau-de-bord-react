import { useEffect, useState } from 'react';
import WeatherWidget from '../components/WeatherWidget';

function Dashboard() {
    const [secondesActivite, SetSecondesActivite] = useState(0);

    useEffect(() => {
        const idTimer = setInterval(() => {
            SetSecondesActivite((s) => s + 1);
        }, 1000);

        return () => {
            clearInterval(idTimer);
        };
    }, []);

    return (
        <>
            <title>Accueil - Mon tableau de bord</title>
            <h1>Tableau de bord</h1>
            <p className="muted">Bienvenue sur votre espace personnel.</p>

            <div className="cards">
                <section className="card">
                    <h2>Session en cours</h2>
                    <p>Temps de session : {secondesActivite} secondes</p>
                </section>

                <WeatherWidget latitude={50.3591} longitude={3.5251} ville="Valenciennes" />
            </div>
        </>
    );
}

export default Dashboard;
