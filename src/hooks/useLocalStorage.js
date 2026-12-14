import { useEffect, useState } from 'react';

function useLocalStorage(cle, valeurParDefaut) {
    const [valeur, setValeur] = useState(() => {
        try {
            const texte = localStorage.getItem(cle);
            return texte !== null ? JSON.parse(texte) : valeurParDefaut;
        } catch (erreur) {
            console.warn(`Lecture impossible de « ${cle} » :`, erreur);
            return valeurParDefaut;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(cle, JSON.stringify(valeur));
        } catch (erreur) {
            console.warn(`Enregistrement impossible de « ${cle} » :`, erreur);
        }
    }, [cle, valeur]);

    return [valeur, setValeur];
}

export default useLocalStorage;
