import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPrintJob = defineObject({
  apiName: "PrintJob",
  displayName: "Print Job",
  pluralDisplayName: "Print Jobs",
  description: "A submitted cloud print request containing document metadata and a destination address for physical mail delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentDigest: str(),
    destinationPostalCode: str(),
    submittedAt: ts(),
    pageCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalPrintShop = defineObject({
  apiName: "RegionalPrintShop",
  displayName: "Regional Print Shop",
  pluralDisplayName: "Regional Print Shops",
  description: "A geographically assigned print facility capable of producing and dispatching physical mail near the recipient.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPostalCarrier = defineObject({
  apiName: "PostalCarrier",
  displayName: "Postal Carrier",
  pluralDisplayName: "Postal Carriers",
  description: "A registered postal carrier entity responsible for physical mail handoff from a print shop to the recipient.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carrierName: str(),
    serviceAreaCode: str(),
    avgDeliveryHours: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchRecord = defineObject({
  apiName: "DispatchRecord",
  displayName: "Dispatch Record",
  pluralDisplayName: "Dispatch Records",
  description: "A record linking a print job to a carrier dispatch event, tracking the physical handoff from shop to mail stream.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    dispatchedAt: ts(),
    confirmedDelivered: bool(),
    deliveryWeightGrams: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationContract = defineObject({
  apiName: "VerificationContract",
  displayName: "Verification Contract",
  pluralDisplayName: "Verification Contracts",
  description: "A governance artifact binding a print job to a verification contract that enforces admission and execution rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractDigest: str(),
    activatedAt: ts(),
    isEnforced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkNode = defineObject({
  apiName: "NetworkNode",
  displayName: "Network Node",
  pluralDisplayName: "Network Nodes",
  description: "A node in the insatsu orchestration network representing a registered participant (shop, carrier, or gateway) with routing metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeType: str(),
    routingWeight: dbl(),
    registeredAt: ts(),
    isOnline: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPrintJobAssignedToShop = defineLink({
  apiName: "printJobAssignedToShop",
  one: {
    object: objPrintJob,
    metadata: {
      apiName: "assignedShop",
      displayName: "assignedShop",
      pluralDisplayName: "assignedShop",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionalPrintShop,
    metadata: {
      apiName: "assignedJobs",
      displayName: "assignedJobs",
      pluralDisplayName: "assignedJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPrintJobHasDispatch = defineLink({
  apiName: "printJobHasDispatch",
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
      apiName: "sourcePrintJob",
      displayName: "sourcePrintJob",
      pluralDisplayName: "sourcePrintJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchRecordCarriedBy = defineLink({
  apiName: "dispatchRecordCarriedBy",
  one: {
    object: objDispatchRecord,
    metadata: {
      apiName: "carrier",
      displayName: "carrier",
      pluralDisplayName: "carrier",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPostalCarrier,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPrintJobCoveredByContract = defineLink({
  apiName: "printJobCoveredByContract",
  one: {
    object: objPrintJob,
    metadata: {
      apiName: "verificationContract",
      displayName: "verificationContract",
      pluralDisplayName: "verificationContract",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationContract,
    metadata: {
      apiName: "coveredPrintJobs",
      displayName: "coveredPrintJobs",
      pluralDisplayName: "coveredPrintJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNetworkNodeRepresentsEntity = defineLink({
  apiName: "networkNodeRepresentsEntity",
  one: {
    object: objNetworkNode,
    metadata: {
      apiName: "representedShop",
      displayName: "representedShop",
      pluralDisplayName: "representedShop",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionalPrintShop,
    metadata: {
      apiName: "networkNodes",
      displayName: "networkNodes",
      pluralDisplayName: "networkNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "insatsuPrintOrchestrationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "insatsuPrintOrchestrationGovernedRecords",
      displayName: "insatsuPrintOrchestrationGovernedRecords",
      pluralDisplayName: "insatsuPrintOrchestrationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintJob,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "insatsuPrintOrchestrationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "insatsuPrintOrchestrationDomainItems",
      displayName: "insatsuPrintOrchestrationDomainItems",
      pluralDisplayName: "insatsuPrintOrchestrationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintJob,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitPrintJob = defineCreateObjectAction({
  objectType: objPrintJob,
  apiName: "submit-print-job",
  displayName: "Submit Print Job",
  description: "Creates a new print job with document digest and destination postal code, setting execution mode and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentDigest: reqStr(),
    destinationPostalCode: reqStr(),
    submittedAt: reqTs(),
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
  description: "Links a print job to a regional print shop based on destination postal code and shop capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentDigest: reqStr(),
    destinationPostalCode: reqStr(),
    submittedAt: reqTs(),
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
  displayName: "Dispatch Via Carrier",
  description: "Creates a dispatch record linking a print job to a postal carrier with tracking number and weight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    dispatchedAt: reqTs(),
    confirmedDelivered: reqBool(),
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
  description: "Marks a dispatch record as confirmed delivered by the carrier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    dispatchedAt: reqTs(),
    confirmedDelivered: reqBool(),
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
  description: "Activates a verification contract, binding its digest to enforce VALIDATE_AND_EXECUTE admission for associated print jobs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractDigest: reqStr(),
    activatedAt: reqTs(),
    isEnforced: reqBool(),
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
  description: "Registers a new node in the orchestration network with routing weight and online status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeType: reqStr(),
    routingWeight: reqDbl(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
