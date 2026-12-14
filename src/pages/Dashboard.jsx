import { useEffect, useState } from 'react';
import WeatherWidget from '../components/WeatherWidget';
import { Link } from 'react-router';
import useTasks from '../hooks/useTasks';
import useLocalStorage from '../hooks/useLocalStorage';

function Dashboard() {
    const [secondesActivite, SetSecondesActivite] = useState(0);
    const { state } = useTasks();
    const [prenom] = useLocalStorage('prenom', 'Visiteur');

    useEffect(() => {
        const idTimer = setInterval(() => {
            SetSecondesActivite((s) => s + 1);
        }, 1000);

        return () => {
            clearInterval(idTimer);
        };
    }, []);

    const totalTaches = state.tasks.length;
    const tachesEnCours = state.tasks.filter((t) => !t.done).length;

    return (
        <>
            <title>Accueil - Mon tableau de bord</title>
            <h1>Bonjour, {prenom}</h1>
            <p className="muted">Bienvenue sur votre espace personnel.</p>

            <div className="cards">
                <section className="card">
                    <h2>Session en cours</h2>
                    <p>Temps de session : {secondesActivite} secondes</p>
                </section>

                <WeatherWidget latitude={50.3591} longitude={3.5251} ville="Valenciennes" />

                <section className="card">
                    <h2>Mes tâches</h2>
                    <p>
                        <strong>{tachesEnCours}</strong> à faire sur <strong>{totalTaches}</strong>
                    </p>
                    {totalTaches > 0 && tachesEnCours === 0 && (
                        <p>Bravo, toutes vos tâches sont terminées !</p>
                    )}
                    <Link to="/tasks">Voir mes tâches</Link>
                </section>
            </div>
        </>
    );
}

export default Dashboard;
