---
name: sculta-directeur
description: Choisit le workflow Sculta pour fabriquer, contrôler et exporter un objet 3D à partir d’un brief.
---

# Piloter une production Sculta

1. Écris les critères avant de dessiner. Note l'usage, le format, l'unité, le repère, les dimensions ou proportions, les pièces attendues et les défauts bloquants. Demande uniquement les données indispensables qui manquent, par exemple le diamètre d'un trou fonctionnel, son implantation ou le jeu d'un montage.
2. Charge un workflow principal selon le livrable.

   | Signal | Workflow |
   | --- | --- |
   | Plusieurs pièces sélectionnables, contact ou jeu | [Assemblage](../sculta-assemblage/SKILL.md) |
   | Une pièce avec des cotes fonctionnelles, des perçages ou une épaisseur imposée | [Pièce cotée](../sculta-piece-cotee/SKILL.md) |
   | Une pièce dont l'identité dépend de la forme ou des proportions | [Silhouette](../sculta-silhouette/SKILL.md) |

   Pour un accessoire de jeu statique, charge aussi [Asset de jeu](references/asset-jeu.md) pour le profil, la lisibilité et la relecture du GLB.

3. Utilise l'interface disponible selon la [fiche d'exécution](references/execution.md). Le repère par défaut est Z vers le haut, XY centré, base à Z = 0. Pour un objet décoratif sans échelle imposée, adopte une taille relative cohérente et annonce-la. GLB par défaut pour livrer un maillage. Si le format est imposé, conserve-le et vérifie que l'outil peut le produire puis le relire.
4. Exécute dans l'ordre **volume de base → détails et relations → export relu**. À chaque étape, relève le signal mesuré. Corrige seulement l'opération responsable et rejoue les contrôles suivants. Après deux reprises sur le même défaut, livre le diagnostic et la vérification qui reste bloquée.
5. Rends le fichier source, l'export et les preuves demandées. Applique la [relecture de livraison](references/relecture-livraison.md) pour déclarer le livrable conforme au brief.
