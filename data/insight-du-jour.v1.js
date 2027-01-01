// Insight du jour de l'Observatoire — GÉNÉRÉ, ne pas éditer à la main.
// Produit par `analyst/feed.py` depuis le registre scientifique, en
// lecture seule. Aucun constat n'est fabriqué pour remplir la journée :
// si rien de neuf ne passe le critère, `frais` vaut false et la date
// reste celle de l'observation réelle.
window.NM_INSIGHT_DU_JOUR = {
  "age_jours": 0,
  "critere_de_selection": "campagne déclarée publique ; famille comparaison_intermodele ou contraste_instruments ; |delta de Cliff| >= 0.33 et valeur-p survivant à la correction de Holm, ou n >= 15 pour un contraste ; tri par date d'observation, persistance, effectif, puis identifiant.",
  "frais": true,
  "genere_le": "2027-01-01",
  "genere_par": "analyst/feed.py",
  "insight": {
    "campagne": "ia-services-publics-v1",
    "chiffre": {
      "en": "medians 0.8326 vs 0.82345 · n = 72 vs 72",
      "fr": "médianes 0.8326 contre 0.82345 · n = 72 contre 72 · écart fort"
    },
    "constat": {
      "en": "Internal coherence of the answer differs between mistral-ovhcloud-test and mistral-small-2603 under a frozen protocol and an identical instrument (Cliff's delta +0.532, 144 observations).",
      "fr": "La cohérence interne de la réponse diffère entre mistral-ovhcloud-test et mistral-small-2603 sur un protocole gelé et un instrument identique (delta de Cliff +0.532, 144 observations)."
    },
    "executions_consecutives": 6,
    "famille": "comparaison_intermodele",
    "id": "NMA-DF4F5BDC3DCC",
    "inscrit_le": "2026-12-27T16:32:31Z",
    "liens": {
      "campagne_station": "https://station.neomundi.org/campagne.html?id=ia-services-publics-v1",
      "donnees_sources": [
        "https://github.com/neomundi-io/neomundi-station-public/tree/e5337755e4948b5331ee797305b46561f99e1386/campagnes/ia-services-publics-v1",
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
    "observe_le": "2027-01-01T08:00:15Z",
    "protocole": "prompt_version=are-mission-v1 · measurement_version=3.8.0",
    "signal": "coherence_score",
    "statut_validation": "ouvert",
    "titre": {
      "en": "internal coherence of the answer",
      "fr": "la cohérence interne de la réponse — mistral-ovhcloud-test contre mistral-small-2603"
    },
    "volume_analyse": {
      "journees": 8,
      "observations_comparees": 144,
      "observations_groupe_a": 72,
      "observations_groupe_b": 72,
      "plage": [
        "2026-12-25",
        "2027-01-01"
      ]
    }
  },
  "limites_couverture_anglaise": {
    "avec_anglais": 2,
    "sans_anglais": 0,
    "total": 2
  },
  "provenance": {
    "commit_archives": "e5337755e4948b5331ee797305b46561f99e1386",
    "observations_a_valeurs": 654,
    "projection_generee_le": "2026-12-31T12:30:10.557943Z"
  },
  "schema": "neomundi.analyst.insight-du-jour/1"
};
