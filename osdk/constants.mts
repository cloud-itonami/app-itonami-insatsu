export const REPO_FULL_NAME = "cloud-itonami/app-itonami-insatsu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-insatsu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.insatsuprintorchestration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiInsatsu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Insatsu Print & Postal Orchestration" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cloud print job lifecycle from document submission through regional shop assignment, carrier dispatch, and verification contract enforcement." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "insatsuPrintOrchestrationToRepositoryAnchor",
    "fromObject": "PrintJob",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "insatsuPrintOrchestrationToCanonicalParent",
    "fromObject": "PrintJob",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/insatsu-print-orchestration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PrintJob": "entityId",
  "RegionalPrintShop": "entityId",
  "PostalCarrier": "entityId",
  "DispatchRecord": "entityId",
  "VerificationContract": "entityId",
  "NetworkNode": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-print-job": {
    "objectType": "PrintJob",
    "primaryKey": "entityId"
  },
  "assign-regional-shop": {
    "objectType": "PrintJob",
    "primaryKey": "entityId"
  },
  "dispatch-via-carrier": {
    "objectType": "DispatchRecord",
    "primaryKey": "entityId"
  },
  "confirm-delivery": {
    "objectType": "DispatchRecord",
    "primaryKey": "entityId"
  },
  "activate-verification-contract": {
    "objectType": "VerificationContract",
    "primaryKey": "entityId"
  },
  "register-network-node": {
    "objectType": "NetworkNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
