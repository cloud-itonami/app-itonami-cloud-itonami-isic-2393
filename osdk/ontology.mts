import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single production run of porcelain or ceramic products through the forming-glazing-firing pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    productType: str(),
    unitWeightGrams: dbl(),
    glazeDefectRate: dbl(),
    chipResistanceScore: int(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKilnLine = defineObject({
  apiName: "KilnLine",
  displayName: "Kiln Line",
  pluralDisplayName: "Kiln Lines",
  description: "A kiln or firing line used to vitrify formed ceramic bodies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kilnId: str(),
    kilnType: str(),
    maxTemperatureCelsius: int(),
    lastMaintenanceAt: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormingEquipment = defineObject({
  apiName: "FormingEquipment",
  displayName: "Forming Equipment",
  pluralDisplayName: "Forming Equipments",
  description: "Equipment used to shape raw ceramic materials (jigger, jolley, RAM press, or slip-cast mould).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentId: str(),
    formingMethod: str(),
    productionRatePerHour: int(),
    lastCalibratedAt: ts(),
    needsCalibration: bool(),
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
  description: "A flagged safety or materials-safety issue raised during plant operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCode: str(),
    severity: str(),
    category: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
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
  description: "An outbound shipment of finished porcelain or ceramic products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    destinationRegion: str(),
    totalUnits: int(),
    shippedAt: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRawMaterialLot = defineObject({
  apiName: "RawMaterialLot",
  displayName: "Raw Material Lot",
  pluralDisplayName: "Raw Material Lots",
  description: "A lot of raw ceramic material (kaolin, feldspar, quartz, or ball clay) received and logged for production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    materialType: str(),
    quantityKg: dbl(),
    purityPercent: dbl(),
    receivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedOnKiln = defineLink({
  apiName: "batchProducedOnKiln",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "kilnLines",
      displayName: "kilnLines",
      pluralDisplayName: "kilnLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKilnLine,
    metadata: {
      apiName: "productionBatches",
      displayName: "productionBatches",
      pluralDisplayName: "productionBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchFormedOnEquipment = defineLink({
  apiName: "batchFormedOnEquipment",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "formingEquipment",
      displayName: "formingEquipment",
      pluralDisplayName: "formingEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormingEquipment,
    metadata: {
      apiName: "productionBatches",
      displayName: "productionBatches",
      pluralDisplayName: "productionBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchShippedInOrder = defineLink({
  apiName: "batchShippedInOrder",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipmentOrders",
      displayName: "shipmentOrders",
      pluralDisplayName: "shipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "productionBatch",
      displayName: "productionBatch",
      pluralDisplayName: "productionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernRaisedOnEquipment = defineLink({
  apiName: "safetyConcernRaisedOnEquipment",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "formingEquipment",
      displayName: "formingEquipment",
      pluralDisplayName: "formingEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormingEquipment,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRawMaterialUsedInBatch = defineLink({
  apiName: "rawMaterialUsedInBatch",
  one: {
    object: objRawMaterialLot,
    metadata: {
      apiName: "productionBatches",
      displayName: "productionBatches",
      pluralDisplayName: "productionBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "rawMaterialLot",
      displayName: "rawMaterialLot",
      pluralDisplayName: "rawMaterialLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create or update a production batch record with product-type, weight, glaze-defect-rate, and chip-resistance data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    productType: reqStr(),
    unitWeightGrams: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleKilnMaintenance = defineCreateObjectAction({
  objectType: objKilnLine,
  apiName: "schedule-kiln-maintenance",
  displayName: "Schedule Kiln Maintenance",
  description: "Record a maintenance event for a kiln line and update the last-maintenance timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kilnId: reqStr(),
    kilnType: reqStr(),
    maxTemperatureCelsius: reqInt(),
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
  description: "Raise a new safety or materials-safety concern linked to a piece of plant equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCode: reqStr(),
    severity: reqStr(),
    category: reqStr(),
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
  description: "Mark a shipment order as dispatched and record the shipping timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    destinationRegion: reqStr(),
    totalUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRawMaterialLot = defineCreateObjectAction({
  objectType: objRawMaterialLot,
  apiName: "register-raw-material-lot",
  displayName: "Register Raw Material Lot",
  description: "Log a new raw-material lot (kaolin, feldspar, quartz, ball-clay) with quantity and purity data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    materialType: reqStr(),
    quantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
