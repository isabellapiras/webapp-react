# Ex Libris – Frontend

Interfaccia React di **Ex Libris**, un catalogo online di libri ispirato a siti come Feltrinelli.
Progetto finale del bootcamp Full Stack Developer di Boolean.

Il backend (API Express + Prisma) è nella repository `webapp-express`.

## Cosa fa

- **Catalogo** a card con copertina, titolo, autore e prezzo
- **Scheda del libro** con tutti i dettagli
- **Area riservata** con login: la proprietaria può aggiungere, modificare e cancellare i libri e caricare la copertina

## Tecnologie

- **React** + **Vite**
- **React Router** (layout con `Outlet`, `NavLink`, rotte dinamiche)
- **Bootstrap** per lo stile
- **React Toastify** per i messaggi di conferma e di errore
- **Auth0** (`@auth0/auth0-react`) per il login

## Struttura

```
src/
  pages/        → Home, Catalogo, Scheda, Aggiungi, Modifica, Login, 404
  layouts/      → layout comune con header e footer
  components/   → BookForm (creazione e modifica), DeleteBook, Loader
  lib/vars.js   → indirizzo del backend
```

## Scelte principali

- **Un solo form** (`BookForm`) per creare e modificare: la prop `updateId` decide se fare una `POST` o una `PATCH` e se riempire i campi con i dati del libro
- **Campi controllati** con `useState`; la copertina viene inviata con **FormData**
- **Loader** durante il caricamento e **redirect alla 404** se un libro non esiste
- **Rendering condizionale**: i pulsanti di gestione si vedono solo da loggati, e le pagine del form rimandano alla 404 se non si è loggati
- Le richieste protette mandano il **token di Auth0** nell'header `Authorization: Bearer`

## Come avviarlo

1. installa le dipendenze: `pnpm install`
2. crea un file `.env` (vedi sotto)
3. avvia il backend (vedi la sua repository)
4. avvia il frontend: `pnpm dev` → `http://localhost:5173`

## Variabili d'ambiente

```
VITE_AUTH_DOMAIN=il-tuo-tenant.auth0.com
VITE_AUTH_CLIENT_ID=client-id-dell-app-react
VITE_AUTH_AUDIENCE=https://identifier-della-tua-api
```
