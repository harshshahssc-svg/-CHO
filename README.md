# Écho

A black and white music player that runs in the browser and plays audio files from your own device.

## Run it
Open `index.html`, or publish with GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Notes
- Songs, covers, notes and saved moments stay in your browser. No music is included. Signed-in users share name, email, photo and played song titles with the owner.
- AI genre search only works on the Claude-hosted version and is hidden elsewhere.

## Login and dashboard
1. Firebase: enable Authentication → Google, and create a Firestore database.
2. Paste `firestore.rules` into Firestore → Rules, replace YOUR_GMAIL@gmail.com, and publish.
3. Authentication → Settings → Authorized domains: add `yourusername.github.io`.
4. Dashboard: open `/admin.html` on your site.
Login only works from the hosted site, not by opening the file.
