# WayPoint

An offline-first trip and event planner prototype. Explore fictional places and accessibility features, save sample event sessions, and organize trips on the same device. The demo data is not guidance for real venues; nothing is shared or synced.

## Run locally

Clone this repository, then from its root run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://localhost:8000](http://localhost:8000). Python 3 serves the files; no build step or account is needed. To run the automated tests and syntax checks with Node.js:

```sh
npm test
npm run check
```

## Check offline access

Start online on localhost or HTTPS. Save a sample event session and create a mock trip. Once **Offline access** says the files are cached, disconnect and reload. Check **Saved** for the session and **Planner** for the trip in the same browser profile.
