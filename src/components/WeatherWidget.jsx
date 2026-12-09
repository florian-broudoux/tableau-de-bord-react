import { useEffect, useState } from 'react';

function WeatherWidget({ latitude, longitude, ville }) {
    const [meteo, setMeteo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function charger() {
            setLoading(true);
            setErreur(null);

            try {
                const parametres = new URLSearchParams({
                    latitude,
                    longitude,
                    current: 'temperature_2m,weather_code,wind_speed_10m',
                    timezone: 'Europe/Paris',
                });

                const reponse = await fetch(`https://api.open-meteo.com/v1/forecast?${parametres}`)

                if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);

                const donnees = await reponse.json()
                if (!ignore) setMeteo(donnees.current);
            } catch (err) {
                if (!ignore) setErreur(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }
        charger();

        return() => {
            ignore = true;
        };
    }, [latitude, longitude]);

    let contenu;
        if (loading) {
            contenu = <p role="status">⏳ Chargement de la météo…</p>;
        } else if (erreur) {
            contenu = (
            <p className="form-error" role="alert">
                Impossible de charger la météo : {erreur}
            </p>
        );
        } else {
            contenu = (
            <>
                <p className="temperature">{Math.round(meteo.temperature_2m)} °C</p>
                <p className="muted">Vent : {Math.round(meteo.wind_speed_10m)} km/h</p>
            </>
        );
        }

    return (
        <section className="card">
            <h2>Météo à {ville}</h2>
            {contenu}
            <p className="source">
                Données météo :{' '}
                <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
                    Open-Meteo.com
                </a>
            </p>
        </section>
    );
}

export default WeatherWidget;
