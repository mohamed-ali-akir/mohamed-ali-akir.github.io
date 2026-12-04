# mohamed-ali-akir.github.io

Racine du domaine `mohamed-ali-akir.github.io`. Le portfolio lui-même est dans le dépôt
[Portfolio](https://github.com/mohamed-ali-akir/Portfolio), servi sous `/Portfolio/`.

Ce dépôt ne contient que ce qui doit se trouver à la racine du domaine :

| Fichier          | Rôle                                                                                   |
| ---------------- | -------------------------------------------------------------------------------------- |
| `robots.txt`     | Les robots ne lisent que celui de la racine : il déclare le sitemap du portfolio       |
| `index.html`     | Redirige `mohamed-ali-akir.github.io` vers `/Portfolio/`                               |
| `404.html`       | Renvoie `/portfolio/…` (minuscules) vers `/Portfolio/…`, l'adresse étant sensible à la casse |
| `redirection.js` | Le script de cette redirection                                                         |

Publication : **Settings → Pages → Deploy from a branch → `main` / `(root)`**. Le dépôt doit être public.
