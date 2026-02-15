# CleanTag — Laundry-as-a-Service

CleanTag est une application de réservation de machines à laver (Laundry-as-a-Service) développée avec React et Bootstrap, et utilisant un serveur JSON (json-server) pour simuler l'API. Le projet permet aux utilisateurs de consulter les machines disponibles, réserver une plage horaire, voir et annuler leurs réservations.

**Principales fonctionnalités**
- **Réservation**: Réserver une machine pour une plage horaire.
- **Disponibilité**: Voir l'état (libre/occupée) des machines en temps réel (mock).
- **Gestion des réservations**: Créer, lister et annuler des réservations.
- **Interface responsive**: UI construite avec Bootstrap pour mobile et desktop.

**Stack technique**
- **Frontend**: React (Create React App)
- **UI**: Bootstrap (React-Bootstrap possible)
- **Backend (mock)**: json-server pour simuler les endpoints REST
- **Dépendances courantes**: `axios` ou `fetch` pour les appels API

**Prérequis**
- **Node.js** >= 14 et **npm** ou **yarn** installés

**Installation & démarrage (développement)**
1. Cloner le dépôt:

```
git clone <votre-repo-url>
cd <votre-projet>
```

2. Installer les dépendances:

```
npm install
```

3. Démarrer le serveur JSON (mock API):

```
npx json-server --watch db.json --port 4000
```

4. Lancer l'application React:

```
npm start
```

L'application sera accessible sur `http://localhost:3000` et le mock API sur `http://localhost:4000`.

**Endpoints API (exemples avec json-server)**
- **GET /machines**: liste des machines et leur état
- **GET /reservations**: liste des réservations
- **POST /reservations**: créer une nouvelle réservation
- **DELETE /reservations/:id**: annuler une réservation

Assurez-vous que `db.json` contient des collections `machines` et `reservations` structurées ainsi:

```json
{
  "machines": [
    { "id": 1, "name": "Machine A", "status": "available" }
  ],
  "reservations": []
}
```

**Organisation suggérée**
- **src/components/**: composants réutilisables (MachineCard, ReservationForm)
- **src/pages/**: vues principales (Dashboard, MyReservations)
- **src/services/api.js**: client API (axios/fetch)

**Bonnes pratiques & suggestions**
- Valider les créneaux côté frontend avant POST.
- Ajouter authentification si nécessaire pour lier les réservations à un utilisateur.
- Utiliser WebSocket ou polling pour rafraîchir l'état des machines en temps réel.

**Contribuer**
- Créez une branche de fonctionnalité, ajoutez des tests si pertinent, puis ouvrez une merge request.

**Licence**
- Indiquez la licence de votre projet ici (par exemple MIT).

---

Fichier modifié: [README.md](README.md)