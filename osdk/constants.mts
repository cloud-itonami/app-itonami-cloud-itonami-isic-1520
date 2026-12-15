export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1520" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-152-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.footwearplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1520" as const;
export const ONTOLOGY_DISPLAY_NAME = "Footwear Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for footwear-manufacturing plant operations coordination covering production batches, equipment maintenance, quality concerns, and shipment logistics under a propose-only governance model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/footwear-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "EquipmentMaintenance": "maintenanceId",
  "QualityConcern": "concernId",
  "ShipmentOrder": "shipmentId",
  "AuditLedgerEntry": "entryId",
  "PlantOperator": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-maintenance": {
    "objectType": "EquipmentMaintenance",
    "primaryKey": "maintenanceId"
  },
  "flag-quality-concern": {
    "objectType": "QualityConcern",
    "primaryKey": "concernId"
  },
  "coordinate-shipment": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "approve-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "resolve-concern": {
    "objectType": "QualityConcern",
    "primaryKey": "concernId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
