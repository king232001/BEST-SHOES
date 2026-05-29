# Mettre BEST SHOES en ligne (GitHub Pages)

## 1. Créer le dépôt sur GitHub

1. Allez sur https://github.com/new
2. Nom du dépôt : **BEST-SHOES** (exactement, pour l’URL)
3. Public → Create repository

## 2. Envoyer le site depuis votre PC

```powershell
cd "C:\Users\israe\Projets\BEST-SHOES"
git init
git add .
git commit -m "Site vitrine BEST SHOES"
git branch -M main
git remote add origin https://github.com/king232001/BEST-SHOES.git
git push -u origin main
```

## 3. Activer GitHub Pages

1. GitHub → dépôt **BEST-SHOES** → **Settings** → **Pages**
2. Source : **Deploy from a branch**
3. Branch : **main** / dossier **/(root)**
4. Enregistrer

## 4. Votre adresse

Après 2–5 minutes :

**https://king232001.github.io/BEST-SHOES/**

## Photos du client

Remplacez les fichiers dans `assets/images/hd/` en gardant les **mêmes noms** (ex. `hero-bg.jpg`, `article-robe.jpg`), puis :

```powershell
git add assets/images/hd/
git commit -m "Photos client"
git push
```
