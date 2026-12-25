# Deutsch A2 zu zweit: put it online and turn on sync

Each of you signs in with your username (sushil1 or jenisha1) and password. Progress syncs between phone and laptop, and you see each other on the "Wir zwei" board.

## 1. GitHub Pages (done)

Live at https://sushil2656.github.io/deutsch-a2/ (folder `deutsch-a2/` in the sushil2656.github.io repo). Claude pushes new chapters there. Manual way, if ever needed:

1. Download `deutsch-a2.zip` from the project files and unzip it. You get a folder with `index.html`, `app.js`, `style.css`, `firebase-config.js` and a `chapters` folder.
2. On github.com click **+ › New repository**. Name: `deutsch-a2`. **Public**. Create.
3. Click **uploading an existing file**. Drag in everything from the unzipped folder, including the `chapters` folder (drag the folder itself, Chrome keeps the folder). Commit.
4. **Settings › Pages**: Source "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
5. After 1 to 2 minutes the site is at **https://sushil2656.github.io/deutsch-a2/**. Open it on both phones and add it to the home screen (Share › Add to Home Screen).

New chapters: upload the new `chapters/kNN.js` file and the updated `index.html` the same way (same names replace the old files).

## 2. Logins and sync (done)

Firebase project `deutsch-a2-18d0e` (free Spark plan, owner: Sushil's Google account) is set up:
- Sign-in: Email/Password (username login: `sushil1` -> sushil1@deutsch-a2.app, created on first login). Authorised domain: sushil2656.github.io.
- Firestore in europe-west3 (Frankfurt), production mode, with these rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{doc=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /board/{uid} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

The web config is in `firebase-config.js` (it is meant to be public; the rules protect the data). Usernames map to names in `A2_USERS`.

## German voices

The listening exercises use your device's German voice.
- iPhone: Settings › Accessibility › Spoken Content › Voices › German, download an "Enhanced" voice (e.g. Anna).
- Mac: System Settings › Accessibility › Spoken Content › System voice › Manage voices › German.
- Android / Chrome: Google's German voice is usually built in.

In "Sprechen" you can record your answer in Chrome, Edge, Firefox and Safari (allow the microphone once). You hear yourself and then the example. The recording stays on your device and is gone when you leave the page. Nobody marks it.

## English help and offline use

- The EN button in the top bar shows or hides English translations under the German texts (saved per device). The chapter test never shows English.
- English for a chapter lives in `i18n/kNN.js`. A new chapter needs that file plus script tags in index.html, and its files added to `CORE` in `sw.js` with the version `V` bumped.
- Add to home screen: iPhone Safari > Share > Add to Home Screen; Android Chrome > menu > Install app / Add to Home screen.
- Offline: after one online visit the app opens without internet. Progress made offline is kept on the phone and syncs when it is back online. The very first login needs internet.
