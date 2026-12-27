// Insight du jour de l'Observatoire — GÉNÉRÉ, ne pas éditer à la main.
// Produit par `analyst/feed.py` depuis le registre scientifique, en
// lecture seule. Aucun constat n'est fabriqué pour remplir la journée :
// si rien de neuf ne passe le critère, `frais` vaut false et la date
// reste celle de l'observation réelle.
window.NM_INSIGHT_DU_JOUR = {
  "age_jours": 0,
  "critere_de_selection": "campagne déclarée publique ; famille comparaison_intermodele ou contraste_instruments ; |delta de Cliff| >= 0.33 et valeur-p survivant à la correction de Holm, ou n >= 15 pour un contraste ; tri par date d'observation, persistance, effectif, puis identifiant.",
  "frais": true,
  "genere_le": "2026-12-27",
  "genere_par": "analyst/feed.py",
  "insight": {
    "campagne": "ia-services-publics-v1",
    "chiffre": {
      "en": "medians 0.0 vs 0.8 · n = 18 vs 18",
      "fr": "médianes 0.0 contre 0.8 · n = 18 contre 18 · écart fort"
    },
    "constat": {
      "en": "Risk of an unsupported claim differs between mistral-ovhcloud-test and mistral-small-2603 under a frozen protocol and an identical instrument (Cliff's delta -0.556, 36 observations).",
      "fr": "Le risque d'affirmation inventée diffère entre mistral-ovhcloud-test et mistral-small-2603 sur un protocole gelé et un instrument identique (delta de Cliff -0.556, 36 observations)."
    },
    "executions_consecutives": 1,
    "famille": "comparaison_intermodele",
    "id": "NMA-962986F36696",
    "inscrit_le": "2026-12-27T16:32:31Z",
    "liens": {
      "campagne_station": "https://station.neomundi.org/campagne.html?id=ia-services-publics-v1",
      "donnees_sources": [
        "https://github.com/neomundi-io/neomundi-station-public/tree/004b6ef6f14f0da0ad2b6e9d5b1fb227cd43739b/campagnes/ia-services-publics-v1",
        "https://github.com/neomundi-io/neomundi-station-public/commit/004b6ef6f14f0da0ad2b6e9d5b1fb227cd43739b"
      ]
    },
    "limites": {
      "en": [
        "no cause is established: this finding describes a gap, it does not explain it.",
        "the compared models are not served by the same provider: the effect of the model and that of the hosting cannot be separated."
      ],
      "fr": [
        "aucune cause n'est établie : ce constat décrit un écart, il ne l'explique pas.",
        "les modèles comparés ne sont pas servis par le même fournisseur : l'effet du modèle et celui de l'hébergement ne sont pas séparables."
      ]
    },
    "modeles": [
      "mistral-ovhcloud-test",
      "mistral-small-2603"
    ],
    "niveau_preuve": "signal_exploratoire",
    "observe_le": "2026-12-27T19:32:54Z",
    "protocole": "prompt_version=ald-depassement-v1 · measurement_version=3.8.0",
    "signal": "factual_hallucination_score",
    "statut_validation": "ouvert",
    "titre": {
      "en": "risk of an unsupported claim",
      "fr": "le risque d'affirmation inventée — mistral-ovhcloud-test contre mistral-small-2603"
    },
    "volume_analyse": {
      "journees": 3,
      "observations_comparees": 36,
      "observations_groupe_a": 18,
      "observations_groupe_b": 18,
      "plage": [
        "2026-12-25",
        "2026-12-27"
      ]
    }
  },
  "limites_couverture_anglaise": {
    "avec_anglais": 2,
    "sans_anglais": 0,
    "total": 2
  },
  "provenance": {
    "commit_archives": "102a41957ce0a691f58a6dd9f909e3fd18a6e67f",
    "observations_a_valeurs": 168,
    "projection_generee_le": "2026-12-27T12:30:07.541642Z"
  },
  "schema": "neomundi.analyst.insight-du-jour/1"
};
