# Configurazione Firebase per l'autenticazione

## Passaggi per configurare Firebase:

### 1. Crea un progetto Firebase
1. Vai su [Firebase Console](https://console.firebase.google.com/)
2. Clicca su "Aggiungi progetto" o "Create a project"
3. Inserisci il nome del progetto (es. "angular-material-app")
4. Segui i passaggi guidati per completare la creazione

### 2. Registra la tua app web
1. Nella dashboard del progetto, clicca sull'icona Web (`</>`)
2. Inserisci un nickname per l'app (es. "Angular Material App")
3. NON selezionare "Firebase Hosting" per ora
4. Clicca su "Registra app"

### 3. Copia le credenziali Firebase
Dopo la registrazione, vedrai un oggetto di configurazione simile a questo:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

### 4. Aggiorna il file environment.ts
Apri il file `src/environments/environment.ts` e sostituisci i placeholder con le tue credenziali:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: "LA_TUA_API_KEY",
    authDomain: "IL_TUO_AUTH_DOMAIN",
    projectId: "IL_TUO_PROJECT_ID",
    storageBucket: "IL_TUO_STORAGE_BUCKET",
    messagingSenderId: "IL_TUO_MESSAGING_SENDER_ID",
    appId: "IL_TUO_APP_ID"
  }
};
```

### 5. Abilita l'autenticazione Google
1. Nella Firebase Console, vai su "Authentication" nel menu laterale
2. Clicca sulla scheda "Sign-in method"
3. Trova "Google" nella lista dei provider
4. Clicca su "Google" e poi sul pulsante "Abilita" (Enable)
5. Inserisci un'email di supporto per il progetto
6. Clicca su "Salva"

### 6. Configura i domini autorizzati
1. Sempre in "Authentication" > "Settings" > "Authorized domains"
2. Assicurati che `localhost` sia nella lista (dovrebbe esserci di default)
3. Se necessario, aggiungi altri domini per il deployment

### 7. Testa l'applicazione
1. Salva tutte le modifiche
2. L'app dovrebbe ricaricarsi automaticamente
3. Clicca sull'icona utente nella toolbar
4. Dovresti vedere un popup di Google per il login

## Risoluzione problemi

### Errore: "Firebase: Error (auth/unauthorized-domain)"
- Vai su Firebase Console > Authentication > Settings > Authorized domains
- Aggiungi il dominio che stai usando (es. `localhost`)

### Errore: "Firebase: Error (auth/configuration-not-found)"
- Verifica che le credenziali in `environment.ts` siano corrette
- Assicurati di aver abilitato Google Sign-In nella console Firebase

### Il popup di login non si apre
- Controlla la console del browser per errori
- Verifica che i popup non siano bloccati dal browser
- Prova a disabilitare estensioni del browser che potrebbero interferire

## Funzionalità implementate

✅ Login con Google (popup)
✅ Logout
✅ Visualizzazione informazioni utente (nome, email, foto)
✅ Menu dropdown con opzioni utente
✅ Gestione stato autenticazione
✅ UI responsive con Material Design

## Prossimi passi suggeriti

- [ ] Implementare route protette con guards
- [ ] Aggiungere altri provider (Facebook, Twitter, Email/Password)
- [ ] Implementare profilo utente personalizzato
- [ ] Aggiungere Firestore per salvare dati utente
- [ ] Implementare recupero password
- [ ] Aggiungere notifiche per login/logout
