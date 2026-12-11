# Exécuter et relire

## Choisir une interface

- Si Sculta est déjà configuré dans les outils MCP, vérifie que le serveur expose `eval`, `inspect`, `tx` et `export`. Sinon, teste `sculta --version` dans le terminal. Avec le dépôt et ses dépendances locales, teste `npm run sculta -- --version`. Le parcours rejoué utilise cette dernière commande avec Sculta WASM 0.4.6.
- Les exemples des skills utilisent `npm run sculta --` depuis la racine du dépôt. Sur un CLI natif compatible, remplace ce préfixe par `sculta`. Appelle le même binaire avec `spec` pour la syntaxe et `--help` pour les fonctions présentes. Prépare les chemins de sortie avant l'appel.
- Avec le MCP, utilise une session vide réservée à l'objet. Passe le contenu du fichier dans `eval` avec `strict: true`. Ajoute `scene: true` et `out: ["model.glb", "quad.png"]` pour un assemblage. Pour une vue supplémentaire, appelle `export` avec `path`, `view` et la même valeur de `scene`. Contrôle les invariants retournés. Utilise `inspect` avec `lint: true` pour le graphe de contacts.
- Si aucun moteur ne répond, signale le contrôle bloqué. Demande l'accord avant une installation globale, une modification hors workspace ou une publication.

## Réglages et preuves

- Écris dans le fichier uniquement les instructions Sculta-Pipe et les commentaires préfixés par `#`. Pour appliquer un matériau à une pièce, utilise `piece = piece | mat(...)`. Évalue le fichier brut en mode strict avant de le livrer.

- Dans un script coté en millimètres, commence par `units("mm")`. `box` et `cyl` sont centrés par défaut. `z0` fixe la face basse pour les primitives de ces exemples. GLB stocke les mètres et Y vers le haut, donc convertis les axes et l'échelle lors de la relecture. STL et OBJ conservent les valeurs numériques du modèle. La vérification indépendante fournie couvre les GLB statiques de ce pack. Pour un autre format, ouvre le fichier avec un lecteur adapté, contrôle l'échelle, les solides et les propriétés du brief dans le lecteur.
- En mode strict, vérifie aussi le nombre de pièces, `WT=ok`, `NM=0`, le nombre de composantes, les bornes, le volume positif et le genre attendu. `--critique` ajoute des signaux sur la géométrie et les contacts. Une sortie propre de Sculta est le premier contrôle.
- Relis le GLB avec le validateur Khronos et un lecteur de maillage. Contrôle les propriétés dans les coordonnées mondiales du fichier. Le vérificateur de ce pack applique les critères propres aux trois briefs. Pour d'autres objets, adapte les mesures au brief avant de les lancer.
- Les chemins CLI de référence et les schémas MCP proviennent de [Sculta 0.4.6](https://github.com/wrong-nebula/sculta/tree/80bb8a4804d85b1ce427bd185d0b9d6566863871). Dans le dépôt du pack, les exemples et le vérificateur utilisent les mêmes unités et repères.
