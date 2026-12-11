# GPT‑6‑Luna avec et sans le pack

Deux sous-agents GPT‑6‑Luna, avec le même niveau d'effort et des contextes isolés, ont reçu le [brief de la plaque à perçages asymétriques](../../briefs/transfert.md). Les deux ont reçu la sortie de `sculta spec` de la version 0.4.6. Seule la condition « Avec le pack » a reçu les skills, références et exemples. Une génération par condition, sans appel de validation par le sous-agent. Le banc a ensuite exécuté les deux scripts avec les mêmes commandes.

| Condition | Export | Critères | Reprises | Écart radial du trou gauche à mi-épaisseur |
| --- | --- | --- | --- | --- |
| Sans skill | Valide | 7/7 | 0 | 0,0144 mm |
| Avec le pack | Valide | 7/7 | 0 | 0,0036 mm |

Les deux scripts ont produit des trous traversants conformes. Sans skill, le modèle a utilisé des coupeurs de 5 mm, qui s'arrêtent aux faces de la plaque, et les 32 segments par défaut. Avec le pack, les coupeurs dépassent de 1 mm sur chaque face et utilisent 64 segments. L'écart radial observé diminue avec la tessellation plus fine. La réussite est identique sur cet essai. Les tokens et le coût n'étaient pas exposés.

- Sans skill. [Script](sans/candidat.sculta) · [Rapport](sans/essai/transfert/result.json) · [GLB](sans/essai/transfert/model.glb) · [Dessus](sans/essai/transfert/top.png)
- Avec le pack. [Script](avec/candidat.sculta) · [Rapport](avec/essai/transfert/result.json) · [GLB](avec/essai/transfert/model.glb) · [Dessus](avec/essai/transfert/top.png)
