export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2651" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-265-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.measuringcontrolequipmentplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2651" as const;
export const ONTOLOGY_DISPLAY_NAME = "Measuring Control Equipment Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 2651 measuring, testing, navigating and control equipment manufacturing plant operations coordination, covering production batches, calibration benches, test equipment, safety concer" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/measuring-control-equipment-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "CalibrationBench": "entityId",
  "TestEquipment": "entityId",
  "SafetyConcern": "entityId",
  "ShipmentOrder": "entityId",
  "OperatorRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "schedule-bench-maintenance": {
    "objectType": "CalibrationBench",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "entityId"
  },
  "certify-test-equipment": {
    "objectType": "TestEquipment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
