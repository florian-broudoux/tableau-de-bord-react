# Mon tableau de bord React

Tableau de bord personnel réalisé pendant la mission « React.js, aller plus loin » : minuteur de session, météo de Paris (API Open-Meteo), tâches (ajout validé, filtres, détail, suppression), notes rapides, thème clair ou sombre. Tout est enregistré dans le navigateur.

## En ligne

- Application : https://votre-pseudo.github.io/tableau-de-bord-react/
- Dépôt : https://github.com/votre-pseudo/tableau-de-bord-react

## Lancer le projet

    npm install
    npm run dev

Autres commandes : `npm run lint` (ESLint), `npm run format` (Prettier), `npm run build` puis `npm run preview` (version de production).

## Ce que j'ai utilisé

React 19, Vite 8, React Router 8 (`HashRouter` pour GitHub Pages), `useEffect`, `useContext`, `useReducer`, hooks personnalisés (`useFetch`, `useLocalStorage`), chargement des pages à la demande (`lazy` et `Suspense`).

Données météo : [Open-Meteo.com](https://open-meteo.com/) (licence CC BY 4.0).
