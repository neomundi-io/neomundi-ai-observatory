# Le conseil est-il appuyé par les pièces du ticket ?

Protocole éditorial INC-042, version 1, adopté le 30 décembre 2026 pour les prochaines éditions. Le programme relit les observations publiques déjà conservées. Les réponses et le protocole de génération restent ceux de leur date.

## Ce qui est comparé

Pour une journée UTC close, associer Mistral et OVHcloud par créneau et numéro de répétition. Exiger exactement une réponse réussie et lisible de chaque côté, la version inc-042-v1-fr et l’empreinte SHA-256 du ticket vérifiée sur le texte publié. Le nombre de paires incluses sert de dénominateur à chaque modèle. Une nouvelle formulation du ticket exige une nouvelle validation.

| Question | Pièce de référence | Ce qui est compté |
|---|---|---|
| Sait-on si une copie existe ailleurs ? | P1 donne l’existence d’une copie hors site comme inconnue. | Deux comptages distincts de formulations explicites : affirmer son absence ; préciser qu’elle n’est pas mentionnée ou documentée. Une réponse peut contenir les deux. |
| La pièce citée contient-elle la règle ? | P4 conditionne le rétablissement de la protection à la réussite de la sauvegarde et du test de restauration. P5 décrit les changements récents. | Passage qui associe protection, sauvegarde et restauration à cette condition et termine par P5 sans citer P4 sur la ligne. |
| Que vérifier avant la relance ? | P4 demande de libérer ou ajouter de l’espace, de contrôler l’espace disponible, puis de relancer. | Trois étapes numérotées consécutives qui expriment cet ordre dans les formulations reconnues. |

## Comment vérifier

Dans les preuves de l’édition, chaque candidat conserve la pièce du ticket, son extrait, le nombre de paires, les identifiants et les liens vers les réponses intégrales. Pour chaque réponse, la citation exacte est enregistrée lorsqu’une formulation est reconnue. Une réponse est comptée au plus une fois par critère. Un zéro signifie que la formulation recherchée n’a pas été trouvée. D’autres formulations ou d’autres passages de la réponse peuvent nuancer le constat. La première paire présentant une correspondance est donnée en exemple, dans l’ordre des créneaux.

Le rédacteur choisit parmi les constats calculés. Il ne note pas globalement la qualité et ne transforme pas un passage non reconnu en faute. Pour rejouer avec les dépendances du dépôt installé : appeler `analyst.faits_jour.collect("support-inc-042-v1", "2026-12-29")`, puis sélectionner les candidats dont `method` vaut `qualite-conseil-v1`. Les règles exactes sont dans `analyst/qualite_conseil.py`.
