export const REPO_FULL_NAME = "network-awai/app-briefing" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-briefing-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.networkawaiappbriefing" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppBriefing" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Briefing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the network-awai app-briefing system, modelling briefing rooms, WASM host modules, Kotoba S-form specifications, and the appview rendering pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/network-awai-app-briefing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BriefingRoom": "entityId",
  "WasmHostModule": "entityId",
  "KotobaSform": "entityId",
  "AppviewComponent": "entityId",
  "KotobaRegistryEntry": "entityId",
  "MigrationTask": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-briefing-room": {
    "objectType": "BriefingRoom",
    "primaryKey": "entityId"
  },
  "register-kotoba-s-form": {
    "objectType": "KotobaSform",
    "primaryKey": "entityId"
  },
  "deploy-appview-component": {
    "objectType": "AppviewComponent",
    "primaryKey": "entityId"
  },
  "complete-migration-task": {
    "objectType": "MigrationTask",
    "primaryKey": "entityId"
  },
  "verify-wasm-provenance": {
    "objectType": "WasmHostModule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
