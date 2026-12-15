import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2651 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A manufacturing batch of measuring, testing, navigating or control equipment instruments produced on a plant line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    instrumentClass: str(),
    calibrationAccuracy: dbl(),
    quantity: int(),
    defectRate: dbl(),
    lineStation: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalibrationBench = defineObject({
  apiName: "CalibrationBench",
  displayName: "Calibration Bench",
  pluralDisplayName: "Calibration Benchs",
  description: "A physical calibration bench or workstation used to verify and adjust instrument accuracy before release.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benchCode: str(),
    benchType: str(),
    lastCalibrationDate: ts(),
    nextCalibrationDue: ts(),
    isOperational: bool(),
    maintenanceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestEquipment = defineObject({
  apiName: "TestEquipment",
  displayName: "Test Equipment",
  pluralDisplayName: "Test Equipments",
  description: "Test bench or inspection equipment used to validate instrument performance and safety compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentCode: str(),
    equipmentType: str(),
    lastInspectionDate: ts(),
    nextInspectionDue: ts(),
    isCertified: bool(),
    usageHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety or quality concern raised during production, calibration, or testing that requires operator attention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCode: str(),
    severity: str(),
    description: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound shipment order coordinating the dispatch of calibrated instruments from the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    destination: str(),
    carrier: str(),
    estimatedDelivery: ts(),
    shippedAt: ts(),
    isShipped: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRecord = defineObject({
  apiName: "OperatorRecord",
  displayName: "Operator Record",
  pluralDisplayName: "Operator Records",
  description: "A qualified plant operator who performs calibration, assembly, testing, and coordination duties under the Governor's governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    operatorRole: str(),
    certificationLevel: str(),
    joinedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedOnBench = defineLink({
  apiName: "batchProducedOnBench",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalibrationBench,
    metadata: {
      apiName: "productionBatch",
      displayName: "productionBatch",
      pluralDisplayName: "productionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchTestedByEquipment = defineLink({
  apiName: "batchTestedByEquipment",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "testedBatches",
      displayName: "testedBatches",
      pluralDisplayName: "testedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestEquipment,
    metadata: {
      apiName: "testEquipment",
      displayName: "testEquipment",
      pluralDisplayName: "testEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernRaisedOnBatch = defineLink({
  apiName: "safetyConcernRaisedOnBatch",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "relatedConcerns",
      displayName: "relatedConcerns",
      pluralDisplayName: "relatedConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "safetyConcern",
      displayName: "safetyConcern",
      pluralDisplayName: "safetyConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentContainsBatch = defineLink({
  apiName: "shipmentContainsBatch",
  one: {
    object: objShipmentOrder,
    metadata: {
      apiName: "shippedBatches",
      displayName: "shippedBatches",
      pluralDisplayName: "shippedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipmentOrder",
      displayName: "shipmentOrder",
      pluralDisplayName: "shipmentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesEquipment = defineLink({
  apiName: "operatorManagesEquipment",
  one: {
    object: objOperatorRecord,
    metadata: {
      apiName: "managedEquipment",
      displayName: "managedEquipment",
      pluralDisplayName: "managedEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestEquipment,
    metadata: {
      apiName: "operatorRecord",
      displayName: "operatorRecord",
      pluralDisplayName: "operatorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create or update a production batch record with instrument-class, calibration-accuracy, quantity, and defect-rate data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    instrumentClass: reqStr(),
    calibrationAccuracy: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleBenchMaintenance = defineCreateObjectAction({
  objectType: objCalibrationBench,
  apiName: "schedule-bench-maintenance",
  displayName: "Schedule Bench Maintenance",
  description: "Set or update the next calibration due date and maintenance status for a calibration bench.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benchCode: reqStr(),
    benchType: reqStr(),
    lastCalibrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a new safety or quality concern with severity classification and link it to a production batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCode: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipmentOrder = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment-order",
  displayName: "Dispatch Shipment Order",
  description: "Mark a shipment order as shipped, recording the carrier, destination, and dispatch timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    destination: reqStr(),
    carrier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyTestEquipment = defineCreateObjectAction({
  objectType: objTestEquipment,
  apiName: "certify-test-equipment",
  displayName: "Certify Test Equipment",
  description: "Update the certification status and next inspection due date for test bench equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentCode: reqStr(),
    equipmentType: reqStr(),
    lastInspectionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
