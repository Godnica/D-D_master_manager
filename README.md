# 🔐 Angular Material App con Autenticazione Firebase

Un'applicazione Angular moderna con Material Design e autenticazione Google tramite Firebase.

## 📋 Caratteristiche

### ✨ UI/UX
- 🎨 **Material Design** - Componenti moderni e responsive
- 🌈 **Tema Indigo/Pink** - Palette colori professionale
- 📱 **Responsive** - Funziona su desktop, tablet e mobile
- ⚡ **Animazioni fluide** - Transizioni e hover effects

### 🔐 Autenticazione
- 🔑 **Login con Google** - Autenticazione OAuth2
- 👤 **Gestione profilo** - Avatar, nome, email
- 🔔 **Notifiche** - Feedback visivo per login/logout
- 🎯 **Menu utente** - Dropdown con opzioni personalizzate

### 🛠️ Tecnologie
- **Angular 17** - Framework frontend
- **Angular Material 17** - Libreria UI components
- **Firebase 17** - Backend as a Service
- **TypeScript** - Linguaggio type-safe
- **SCSS** - Styling avanzato

## 🚀 Quick Start

### 1. Installa dipendenze (già fatto)
```bash
npm install
```

### 2. Configura Firebase
Segui la guida in **`QUICK_START.md`** (5 minuti)

### 3. Avvia l'app
```bash
npm start
```

L'app sarà disponibile su: **http://localhost:4200/**

## 📚 Documentazione

- **`QUICK_START.md`** - Setup Firebase in 5 minuti ⚡
- **`FIREBASE_SETUP.md`** - Guida dettagliata configurazione
- **`AUTHENTICATION.md`** - Documentazione tecnica completa

## 🏗️ Struttura Progetto

```
src/app/
├── components/
│   ├── user-menu.component.ts          # Menu dropdown utente
│   └── auth-notifications.component.ts  # Notifiche login
├── services/
│   └── auth.service.ts                  # Servizio autenticazione
├── app.component.ts                     # Componente principale
├── app.component.html                   # Template principale
├── app.component.scss                   # Stili componente
└── app.config.ts                        # Configurazione app + Firebase
```

## 🎯 Come Usare

### Login
1. Clicca sull'icona utente (in alto a destra)
2. Si aprirà il popup Google Sign-In
3. Seleziona il tuo account Google
4. Vedrai una notifica di benvenuto

### Menu Utente
Dopo il login, clicca sull'avatar per vedere:
- 👤 Informazioni profilo
- ⚙️ Impostazioni (da implementare)
- 🚪 Logout

## 🔧 Comandi Utili

```bash
# Avvia server di sviluppo
npm start

# Build per produzione
npm run build

# Esegui test
npm test

# Lint del codice
npm run lint
```

## 📦 Componenti Material Usati

- ✅ Toolbar
- ✅ Buttons (raised, stroked, icon)
- ✅ Cards
- ✅ Icons
- ✅ Form Fields
- ✅ Input
- ✅ Chips
- ✅ Menu
- ✅ Divider
- ✅ Snackbar

## 🎨 Personalizzazione

### Cambiare tema
Modifica in `src/styles.scss`:
```scss
@use '@angular/material' as mat;
@include mat.core();

$my-primary: mat.define-palette(mat.$indigo-palette);
$my-accent: mat.define-palette(mat.$pink-palette);
```

### Aggiungere componenti Material
```typescript
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [MatButtonModule]
})
```

## 🐛 Troubleshooting

### Errore Firebase
- Verifica credenziali in `src/environments/environment.ts`
- Controlla che Google Sign-In sia abilitato in Firebase Console

### Popup bloccato
- Permetti popup per localhost nelle impostazioni browser

### App non si ricarica
- Ferma il server (Ctrl+C) e riavvia con `npm start`

## 🚧 Prossimi Sviluppi

- [ ] Route guards per pagine protette
- [ ] Integrazione Firestore
- [ ] Profilo utente personalizzabile
- [ ] Altri provider di autenticazione
- [ ] Dark mode
- [ ] Internazionalizzazione (i18n)

## 📝 Note Importanti

⚠️ **Prima di usare l'autenticazione**:
1. Devi configurare Firebase (vedi `QUICK_START.md`)
2. Le credenziali in `environment.ts` sono placeholder
3. Serve un progetto Firebase attivo

## 🤝 Supporto

Per problemi o domande:
1. Controlla `AUTHENTICATION.md` per troubleshooting
2. Verifica la console del browser (F12)
3. Controlla i log di Firebase Console

## 📄 Licenza

Questo progetto è stato creato come esempio educativo.

---

**Creato con** ❤️ **usando Angular + Material + Firebase**

**Versione**: 1.0.0  
**Data**: Novembre 2025  
**Stato**: ✅ Pronto per configurazione Firebase
