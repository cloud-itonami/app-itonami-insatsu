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
  description: "Common governed interface for cloud-itonami/app-itonami-insatsu under ADR-2608130100 and ADR-0093.",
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

export const objPrintJob = defineObject({
  apiName: "PrintJob",
  displayName: "Print Job",
  pluralDisplayName: "Print Jobs",
  description: "A submitted print request containing a document reference and destination address, tracked through its full lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentRef: str(),
    destinationAddress: str(),
    copies: int(),
    paperSize: str(),
    submittedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalPrintShop = defineObject({
  apiName: "RegionalPrintShop",
  displayName: "Regional Print Shop",
  pluralDisplayName: "Regional Print Shops",
  description: "A physical print facility registered in the network, capable of fulfilling print jobs within its service area.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shopName: str(),
    regionCode: str(),
    capacityPerDay: int(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPostalCarrier = defineObject({
  apiName: "PostalCarrier",
  displayName: "Postal Carrier",
  pluralDisplayName: "Postal Carriers",
  description: "A postal service entity responsible for last-mile physical delivery of printed materials.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carrierName: str(),
    serviceArea: str(),
    avgDeliveryHours: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchRecord = defineObject({
  apiName: "DispatchRecord",
  displayName: "Dispatch Record",
  pluralDisplayName: "Dispatch Records",
  description: "A record linking a completed print job to a postal carrier for physical handoff.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    dispatchedAt: ts(),
    estimatedDelivery: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationContract = defineObject({
  apiName: "VerificationContract",
  displayName: "Verification Contract",
  pluralDisplayName: "Verification Contracts",
  description: "A contract defining the verification rules and checks that must pass before a print job proceeds to dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractVersion: str(),
    requiredChecks: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkNode = defineObject({
  apiName: "NetworkNode",
  displayName: "Network Node",
  pluralDisplayName: "Network Nodes",
  description: "A node in the print orchestration network representing a routing or processing step in the job pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeType: str(),
    didIdentifier: str(),
    lastHeartbeat: ts(),
    isReachable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToShop = defineLink({
  apiName: "assignedToShop",
  one: {
    object: objPrintJob,
    metadata: {
      apiName: "assignedJobs",
      displayName: "assignedJobs",
      pluralDisplayName: "assignedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionalPrintShop,
    metadata: {
      apiName: "assignedPrintJobs",
      displayName: "assignedPrintJobs",
      pluralDisplayName: "assignedPrintJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchedViaCarrier = defineLink({
  apiName: "dispatchedViaCarrier",
  one: {
    object: objPrintJob,
    metadata: {
      apiName: "dispatchedJobs",
      displayName: "dispatchedJobs",
      pluralDisplayName: "dispatchedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPostalCarrier,
    metadata: {
      apiName: "dispatchedPrintJobs",
      displayName: "dispatchedPrintJobs",
      pluralDisplayName: "dispatchedPrintJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasDispatchRecord = defineLink({
  apiName: "hasDispatchRecord",
  one: {
    object: objPrintJob,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchRecord,
    metadata: {
      apiName: "parentPrintJob",
      displayName: "parentPrintJob",
      pluralDisplayName: "parentPrintJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByContract = defineLink({
  apiName: "governedByContract",
  one: {
    object: objPrintJob,
    metadata: {
      apiName: "governedJobs",
      displayName: "governedJobs",
      pluralDisplayName: "governedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationContract,
    metadata: {
      apiName: "governingContracts",
      displayName: "governingContracts",
      pluralDisplayName: "governingContracts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutedThroughNode = defineLink({
  apiName: "routedThroughNode",
  one: {
    object: objRegionalPrintShop,
    metadata: {
      apiName: "routedNodes",
      displayName: "routedNodes",
      pluralDisplayName: "routedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkNode,
    metadata: {
      apiName: "routingShops",
      displayName: "routingShops",
      pluralDisplayName: "routingShops",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitPrintJob = defineCreateObjectAction({
  objectType: objPrintJob,
  apiName: "submit-print-job",
  displayName: "Submit Print Job",
  description: "Creates a new print job from a document reference and destination address, setting initial status to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentRef: reqStr(),
    destinationAddress: reqStr(),
    copies: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRegionalShop = defineCreateObjectAction({
  objectType: objPrintJob,
  apiName: "assign-regional-shop",
  displayName: "Assign Regional Shop",
  description: "Assigns a regional print shop to a pending print job based on destination address proximity and shop capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentRef: reqStr(),
    destinationAddress: reqStr(),
    copies: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchViaCarrier = defineCreateObjectAction({
  objectType: objDispatchRecord,
  apiName: "dispatch-via-carrier",
  displayName: "Dispatch via Carrier",
  description: "Creates a dispatch record linking a completed print job to a postal carrier and assigns a tracking number.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    dispatchedAt: reqTs(),
    estimatedDelivery: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmDelivery = defineCreateObjectAction({
  objectType: objDispatchRecord,
  apiName: "confirm-delivery",
  displayName: "Confirm Delivery",
  description: "Marks a dispatch record as delivered and updates the parent print job status accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    dispatchedAt: reqTs(),
    estimatedDelivery: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateVerificationContract = defineCreateObjectAction({
  objectType: objVerificationContract,
  apiName: "activate-verification-contract",
  displayName: "Activate Verification Contract",
  description: "Activates a new version of the verification contract, deactivating the previous active version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractVersion: reqStr(),
    requiredChecks: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterNetworkNode = defineCreateObjectAction({
  objectType: objNetworkNode,
  apiName: "register-network-node",
  displayName: "Register Network Node",
  description: "Registers a new node in the orchestration network with its DID identifier and initial reachability status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeType: reqStr(),
    didIdentifier: reqStr(),
    lastHeartbeat: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
