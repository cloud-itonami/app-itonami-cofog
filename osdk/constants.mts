export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cofog" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cofog-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cofogservicecatalogue" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCofog" as const;
export const ONTOLOGY_DISPLAY_NAME = "COFOG Service Actor Catalogue" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloguing UN COFOG-coded public-service actors, their legacy etzhayyim origins, TS-native migration targets, and governance components across the cloud-itonami workspace." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cofog-service-catalogue-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceActor": "entityId",
  "GovernanceComponent": "entityId",
  "EtzhayyimLegacyService": "entityId",
  "AuthorityPolicy": "entityId",
  "KotodamaManifest": "entityId",
  "ArchitectureDecisionRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-service-actor": {
    "objectType": "ServiceActor",
    "primaryKey": "entityId"
  },
  "freeze-legacy-service": {
    "objectType": "EtzhayyimLegacyService",
    "primaryKey": "entityId"
  },
  "validate-kotodama-manifest": {
    "objectType": "KotodamaManifest",
    "primaryKey": "entityId"
  },
  "accept-architecture-decision": {
    "objectType": "ArchitectureDecisionRecord",
    "primaryKey": "entityId"
  },
  "activate-authority-policy": {
    "objectType": "AuthorityPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
