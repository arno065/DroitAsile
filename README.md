# DroitAsile

Guide pratique & Mode Guichet — État civil et protection en France.

Application indépendante d’information juridique sourcée (CESEDA / Code civil) — Non affiliée à l’OFPRA, à la CNDA ni à l’État français. Ne remplace pas un conseil d’avocat.

100 % hors-ligne — Aucune donnée personnelle collectée ni transmise sur Internet. Sur le web, le premier chargement et l’installation du cache demandent un accès à l’hébergement statique. Les liens vers les sources officielles s’ouvrent à la demande. Seules la langue et l’apparence sont conservées dans le stockage local de l’application.

## Web et PWA

Avec Node.js 22 et npm :

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Publier le **contenu** de `dist/` sur un hébergement HTTPS statique. Le chemin doit se terminer par `/` si l’application est hébergée dans un sous-répertoire. L’installabilité et le cache hors ligne se vérifient avec le build de production, sur HTTPS ou localhost. Une fois le cache préparé, le parcours et le Mode Guichet sont disponibles sans connexion. Selon le navigateur, l’installation est accessible dans son menu.

## Android

Préparer un JDK 21, le SDK Android (plateforme API 35 et build-tools 34.0.0) et la variable `ANDROID_HOME`. Le projet natif est inclus dans `android/`.

```sh
npm ci
npm run android:apk
```

Le résultat se trouve dans `android/app/build/outputs/apk/debug/app-debug.apk`. Cet APK utilise une signature de développement. Pour une distribution publique, préparer une version de production avec votre clé et les paramètres de signature de votre canal de diffusion. Pour ouvrir le projet dans Android Studio, lancer `npm run android:sync` puis ouvrir le dossier `android/`.

## Références embarquées

Le fichier `src/data/rules.json` contient les 20 fiches (cinq statuts, quatre situations), leurs diagnostics en français, anglais, arabe, ukrainien et persan/dari, et les textes de synthèse en français pour le Mode Guichet. Les références sont intégrées avec leurs liens et leur date de consultation. La mise à jour des références se fait en modifiant ce fichier et en publiant une nouvelle version.
