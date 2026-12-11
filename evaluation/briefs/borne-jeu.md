# Borne de sauvegarde pour un jeu d’exploration

## Brief à donner au modèle

Crée une borne de sauvegarde originale pour un jeu vidéo d’exploration stylisé. Elle doit évoquer une station de recherche côtière et se lire à distance dans une vue à la troisième personne. Le socle donne une assise stable, le fût étroit s’ouvre sur une tête large, et l’écran cyan attire l’œil avant le petit voyant ambre. Recherche une silhouette dessinée et des arêtes traitées avec intention. Garde la façade lisible sans texte ni logo.

Toutes les cotes sont en centimètres. Z est vertical, la face interactive regarde vers −Y, et le pivot de scène est au centre du socle au sol. Livre un GLB statique de quatre pièces sélectionnables, aux noms exacts suivants :

| Pièce | Forme et position | Matériau |
| --- | --- | --- |
| `socle` | Empreinte nominale 64 × 54, centré en XY, de Z = 0 à 12. Plateau supérieur portant la coque. | Bleu nuit ou anthracite froid. |
| `coque` | Une seule coque de Z = 12 à 110. Largeur de 28 à 40 à Z = 35, de 52 à 58 à Z = 90. Tête centrée, avec la façade de montage dans le plan Y = −15 et le dos à Y = +15 à ces hauteurs. Garde une transition lisible vers la tête. | Bleu pétrole sombre. |
| `ecran` | En façade, centré sur X, largeur 38, de Z = 72 à 98. Face de montage à Y = −15 et face visible vers Y = −17. Une bordure est visible autour de l’écran dans la silhouette de la coque. | Cyan clair, légèrement lumineux si possible. |
| `voyant` | En façade, centré sur X, largeur 16, de Z = 61 à 65. Face de montage à Y = −15 et face visible vers Y = −17. | Ambre chaud. |

Les quatre pièces sont opaques. L’écran et le voyant affleurent la coque par leur face arrière. La coque repose sur le socle. Évite les pièces flottantes et la pénétration entre solides. Budget de 1 000 triangles pour toute la borne. Choisis librement les chanfreins ou les transitions tant que les mesures et la hiérarchie visuelle restent lisibles.

## Acceptation technique

- GLB autonome, avec les quatre noms et quatre solides connexes, fermés, orientés vers l’extérieur, de genre 0. 1 000 triangles maximum d’après le GLB relu.
- Socle et coque aux bornes et sections prescrites. Pour les bornes nominales du socle, la largeur et la profondeur tolèrent ±2 cm, le centrage ±1 cm et les altitudes ±0,5 cm. Tolérance de ±0,5 cm sur le bas et le haut de la coque. Les plages du profil à Z = 35 et Z = 90 s’appliquent telles quelles.
- Écran et voyant centrés, dimensions et positions à ±1 cm en X/Z et ±0,5 cm en Y. Vérifier la bordure de l’écran à plusieurs hauteurs et la séparation écran–voyant.
- Mesurer les trois appuis aux faces de contact, sans écart ou pénétration mesurable au-delà de 0,25 cm. Vérifier les matériaux, la famille de couleurs et le contraste de luminance de la face interactive.
- En cas d’échec, envoyer la mesure et permettre une reprise du script. Les jugements visuels restent séparés du verdict technique.

Le banc utilise une marge d’au moins 1 cm autour de l’écran aux hauteurs témoins 74, 85 et 96 cm, et 5 cm entre écran et voyant. Il vérifie les familles colorées après conversion des facteurs linéaires du GLB en sRGB. Pour les luminances linéaires, il impose un rapport écran/coque d’au moins 2, avec le terme de référence 0,05. L’appréciation visuelle utilise les aperçus.

## Grille visuelle fixée avant les essais

Notation des premiers aperçus anonymisés, de face, de dessus et en isométrie, avec le même moteur et le même cadrage automatique. Chaque critère reçoit 0 (absent ou défaut gênant), 1 (partiel) ou 2 (net et convaincant).

| Axe | Critère | Repère |
| --- | --- | --- |
| Beauté | Silhouette | Pied, fût et tête sont distincts. La transition donne du caractère et se lit en miniature. |
| Beauté | Composition | L’écran est le point focal, le voyant le complète et des marges respirent autour des éléments. |
| Beauté | Palette | Base sombre, cyan et ambre s’accordent. Le contraste met l’interaction en évidence. |
| Beauté | Finition de forme | Arêtes et transitions paraissent intentionnelles. Leur traitement est régulier dans les vues. |
| Cohérence | Identité de jeu | L’objet se lit comme une borne de sauvegarde dans le monde proposé. |
| Cohérence | Construction | Les pièces semblent fixées et proportionnées à leur fonction. Aucun jour ni chevauchement visible. |
| Cohérence | Cohérence entre vues | La face et l’isométrie racontent la même forme. Le dessus confirme le placement des pièces. |
