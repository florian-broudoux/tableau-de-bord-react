import useFetch from '../hooks/useFetch';

function WeatherWidget({ latitude, longitude, ville }) {
    const parametres = new URLSearchParams({
        latitude,
        longitude,
        current: 'temperature_2m,weather_code,wind_speed_10m',
        timezone: 'Europe/Paris',
    });

    const { data, loading, erreur } = useFetch(
        `https://api.open-meteo.com/v1/forecast?${parametres}`,
    );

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
                <p className="temperature">{Math.round(data.current.temperature_2m)} °C</p>
                <p className="muted">Vent : {Math.round(data.current.wind_speed_10m)} km/h</p>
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
