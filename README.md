# My full-stack journey

A 117-day learning plan with notes, tick marks, flashcards, a study timer and weekly reviews.
Plain HTML, CSS (Tailwind) and JavaScript. No server is needed: it runs on GitHub Pages.

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `fullstack-journey`.
2. In this folder run:

   ```bash
   git init -b main
   git add .
   git commit -m "Add my full-stack journey"
   git remote add origin https://github.com/avijitsannyasi/fullstack-journey.git
   git push -u origin main
   ```
3. On GitHub open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. After a minute the page is at `https://avijitsannyasi.github.io/fullstack-journey/`.

## Turn on Google sign-in

Without this step, progress is saved only in the browser you use. The free Firebase plan is enough.

1. Go to <https://console.firebase.google.com> and create a project.
2. **Authentication > Sign-in method**: enable **Google**.
3. **Authentication > Settings > Authorised domains**: add `avijitsannyasi.github.io`.
4. **Firestore Database**: create a database in production mode.
5. **Firestore > Rules**: paste the rules below with your own Gmail address, then publish.
6. **Project settings > Your apps**: add a web app and copy its values into `js/firebase-config.js`.
7. Commit and push.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /progress/{uid} {
      allow read, write: if request.auth != null
        && request.auth.uid == uid
        && request.auth.token.email_verified == true
        && request.auth.token.email == 'YOUR-GMAIL-ADDRESS';
    }
  }
}
```

The values in `firebase-config.js` are public identifiers. The rules are what protect your data.

## Change things

- Plan: `js/roadmap.js`. Study notes: `js/notes-1.js`, `notes-2.js`, `notes-3.js`.
- Areas (Frontend, Backend, Database, Other): `PHASE_AREA` and `DAY_AREA` at the top of `js/app.js`.
- After changing Tailwind classes in `index.html` or `js/app.js`, run `npm install` once, then `npm run build`.
- To try sign-in locally, serve the folder (`npx serve`) and open `http://localhost:3000`. Opening the file directly works for everything except sign-in.
