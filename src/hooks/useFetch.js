import { useEffect, useState } from 'react';

function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function charger() {
            setLoading(true);
            setErreur(null);

            try {
                const reponse = await fetch(url);

                if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);

                const json = await reponse.json();
                if (!ignore) setData(json);
            } catch (err) {
                if (!ignore) setErreur(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }
        charger();

        return () => {
            ignore = true;
        };
    }, [url]);

    return { data, loading, erreur };
}

export default useFetch;
