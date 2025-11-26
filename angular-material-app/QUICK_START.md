# Configurazione Firebase - Guida Rapida

## ⚡ Setup Veloce (5 minuti)

### 1️⃣ Crea il progetto Firebase

Vai su: https://console.firebase.google.com/

1. Clicca **"Aggiungi progetto"**
2. Nome progetto: `angular-material-app` (o quello che preferisci)
3. Disabilita Google Analytics (opzionale, puoi abilitarlo dopo)
4. Clicca **"Crea progetto"**

### 2️⃣ Registra l'app Web

1. Nella dashboard del progetto, clicca l'icona **Web** (`</>`)
2. Nickname app: `Angular Material App`
3. **NON** selezionare Firebase Hosting
4. Clicca **"Registra app"**

### 3️⃣ Copia le credenziali

Vedrai un codice simile a questo:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAbc123...",
  authDomain: "angular-material-app.firebaseapp.com",
  projectId: "angular-material-app",
  storageBucket: "angular-material-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### 4️⃣ Incolla in environment.ts

Apri: `src/environments/environment.ts`

Sostituisci con le TUE credenziali:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: "AIzaSy...",              // ← La tua API Key
    authDomain: "xxx.firebaseapp.com", // ← Il tuo Auth Domain
    projectId: "xxx",                  // ← Il tuo Project ID
    storageBucket: "xxx.appspot.com",  // ← Il tuo Storage Bucket
    messagingSenderId: "123456",       // ← Il tuo Sender ID
    appId: "1:123:web:abc"            // ← Il tuo App ID
  }
};
```

### 5️⃣ Abilita Google Sign-In

Nella Firebase Console:

1. Menu laterale → **Authentication**
2. Tab **"Sign-in method"**
3. Trova **"Google"** nella lista
4. Clicca su **"Google"**
5. Attiva il toggle **"Abilita"**
6. Inserisci un'email di supporto (la tua email)
7. Clicca **"Salva"**

### 6️⃣ Verifica domini autorizzati

1. Sempre in **Authentication**
2. Tab **"Settings"**
3. Scorri fino a **"Authorized domains"**
4. Verifica che `localhost` sia presente
5. Se non c'è, clicca **"Add domain"** e aggiungi `localhost`

## ✅ Test

1. Salva tutti i file
2. L'app si ricaricherà automaticamente
3. Clicca sull'icona utente in alto a destra
4. Dovresti vedere il popup di Google Sign-In
5. Seleziona un account
6. Vedrai la notifica di benvenuto! 🎉

## 🎯 Checklist

- [ ] Progetto Firebase creato
- [ ] App Web registrata
- [ ] Credenziali copiate in `environment.ts`
- [ ] Google Sign-In abilitato
- [ ] Email di supporto configurata
- [ ] `localhost` nei domini autorizzati
- [ ] File salvato
- [ ] Test login completato

## ❓ Problemi?

### Il popup non si apre
- Controlla che il browser non blocchi i popup
- Apri la console del browser (F12) e cerca errori

### Errore "unauthorized-domain"
- Aggiungi `localhost` ai domini autorizzati in Firebase Console

### Errore "configuration-not-found"
- Verifica che le credenziali in `environment.ts` siano corrette
- Assicurati di aver salvato il file

### Altro
- Controlla `AUTHENTICATION.md` per troubleshooting dettagliato
- Controlla la console del browser per messaggi di errore

## 🚀 Pronto!

Una volta configurato, potrai:
- ✅ Login con Google
- ✅ Vedere il tuo avatar e nome
- ✅ Accedere al menu utente
- ✅ Fare logout

**Tempo totale**: ~5 minuti ⏱️
