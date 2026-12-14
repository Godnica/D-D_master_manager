// Copy this file to `environment.ts` (same folder) and fill in the config of your
// Firebase web app: Firebase console → Project settings → Your apps → SDK setup and configuration.
// `environment.ts` is git-ignored, so your project's identifiers never end up in the repository.
export const environment = {
    production: false,
    firebase: {
        apiKey: "YOUR_API_KEY",
        authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
        databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.YOUR_REGION.firebasedatabase.app",
        projectId: "YOUR_PROJECT_ID",
        storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
        messagingSenderId: "YOUR_SENDER_ID",
        appId: "YOUR_APP_ID",
        measurementId: "YOUR_MEASUREMENT_ID"
    }
};
