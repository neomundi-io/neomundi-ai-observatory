# Comment repérons-nous un groupe qui se distingue ?

Annexe au protocole de rédaction quotidienne NeoMundi · version 1 · adoptée le 30 décembre 2026 pour les prochaines éditions. Les protocoles de collecte et les éditions déjà publiées gardent leur version.

### La question

Dans une même journée UTC, une caractéristique apparaît-elle plus souvent dans un groupe que dans le reste des observations comparables ? Le résultat proposé au rédacteur donne les deux fractions. On peut le retrouver dans les preuves du fait du jour, sur la fiche habituelle de la campagne.

| Campagne | Population et groupe examinés | Caractéristique comptée |
|---|---|---|
| Même ticket informatique (INC-042) | Réponses lisibles à la même version et empreinte de question, groupées par fournisseur et modèle servi déclaré | Longueur en caractères strictement supérieure à la médiane de toutes les réponses incluses ce jour-là. Les égalités restent au dénominateur. |
| FinRobot | Cas vérifiés d’une même journée et d’un même modèle, groupés par variante | Verdict « indeterminate » de l’évaluateur. Les autres variantes du même modèle forment la comparaison. |

### Calcul reproductible

Le module Python `analyst/sous_groupes.py` utilise [pysubgroup 2.0.0](https://pypi.org/project/pysubgroup/2.0.0/). La recherche exhaustive `DFS` essaie les valeurs de la seule dimension prévue, à profondeur 1. La cible est binaire. Au moins cinq observations sont requises dans le groupe et cinq dans son complément. Ce seuil est une convention éditoriale.

Le score `WRAccQF` multiplie la part du groupe dans la population par la différence entre le taux du groupe et celui de la population entière. Seuls les scores strictement positifs sont candidats. Le meilleur score est retenu par population. À égalité, le premier libellé dans l’ordre lexicographique est présenté et les groupes ex æquo figurent dans `equal_best`. Une population uniforme ou trop petite ne produit aucune proposition de cette méthode.

Pour FinRobot, le calcul utilise uniquement les effectifs du lot public. Chaque couple variante/verdict est pondéré par son nombre de cas en répétant la paire pour le calcul. Les sommes doivent correspondre aux effectifs vérifiés de la variante et du lot. Aucun identifiant individuel n’est reconstitué. Pour le ticket, un texte, une version, une empreinte de question, un fournisseur ou un modèle servi manquant exclut la réponse du calcul. Les observations incluses sont listées dans les preuves.

### Lecture du résultat

Le champ `scope` conserve le groupe, les deux numérateurs et dénominateurs, le score, les ex æquo et les références au corpus. Une piste ainsi sélectionnée décrit les données explorées. Le score privilégie certains écarts par construction. Il ne mesure ni la significativité statistique, ni la qualité d’un modèle, ni une relation de cause à effet. Une affirmation de persistance exige une vérification sur d’autres journées comparables.

Pour rejouer, installer les dépendances de `deploy/requirements-redaction.txt` puis appeler `analyst.faits_jour.collect(identifiant, date_UTC)` et lire les candidats portant la méthode `sous-groupes-v1`. Une évolution des critères fera l’objet d’une nouvelle version de cette annexe.

[Code et documentation du projet pysubgroup](https://github.com/flemmerich/pysubgroup)
