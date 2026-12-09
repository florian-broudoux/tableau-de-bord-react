import { useEffect, useState } from 'react';
import WeatherWidget from './components/WeatherWidget';

function App() {
    const [nomUtilisateur, SetNomUtilisateur] = useState('Visiteur');
    const [secondesActivite, SetSecondesActivite] = useState(0);

    useEffect(() => {
        document.title = `Tableau de bord - ${nomUtilisateur}`;
    }, [nomUtilisateur]);

    useEffect(() => {
        const idTimer = setInterval(() => {
            SetSecondesActivite((s) => s + 1);
        }, 1000);

        return () => {
            clearInterval(idTimer);
        };
    }, []);

    return (
        <main className="app-content">
            <h1>Mon tableau de bord</h1>
            <p>Bienvenue, {nomUtilisateur} !</p>

            <div className='cards'>
            <section className="card">
                <h2>Session en cours</h2>
                <p>Temps de session : {secondesActivite} secondes</p>
            </section>

            <WeatherWidget latitude={50.3591} longitude={3.5251} ville="Valenciennes"/>
            </div>

            <div className="form-field">
                <label htmlFor="prenom" className="form-label">
                    Votre prénom
                </label>
                <input
                    id="prenom"
                    type="text"
                    value={nomUtilisateur}
                    onChange={(event) => SetNomUtilisateur(event.target.value)}
                    className="form-input"
                />
            </div>
        </main>
    );
}

export default App;
