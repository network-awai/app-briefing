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

export const objBriefingRoom = defineObject({
  apiName: "BriefingRoom",
  displayName: "Briefing Room",
  pluralDisplayName: "Briefing Rooms",
  description: "A governed briefing room artifact that orchestrates WASM host modules and Kotoba S-forms to produce structured briefings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roomName: str(),
    publicationStatus: str(),
    lastPublishedAt: ts(),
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

export const objWasmHostModule = defineObject({
  apiName: "WasmHostModule",
  displayName: "WASM Host Module",
  pluralDisplayName: "WASM Host Modules",
  description: "A WebAssembly host module (e.g., host_cadence, host_lexicon, host_model) with provenance-verified build artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    wasmFilePath: str(),
    provenanceVerified: bool(),
    buildTimestamp: ts(),
    moduleSizeBytes: int(),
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

export const objKotobaSform = defineObject({
  apiName: "KotobaSform",
  displayName: "Kotoba S-Form",
  pluralDisplayName: "Kotoba S-Forms",
  description: "A Kotoba S-form specification entry registered in the Kotoba registry, defining structured output schemas for briefing generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sformName: str(),
    kotodamaVersion: str(),
    schemaHash: str(),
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

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A registry entry tracking the lifecycle and governance state of Kotoba S-form registrations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryNamespace: str(),
    admissionState: str(),
    reviewerDigest: str(),
    admittedAt: ts(),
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

export const objAppviewComponent = defineObject({
  apiName: "AppviewComponent",
  displayName: "Appview Component",
  pluralDisplayName: "Appview Components",
  description: "A deployable appview component (Svelte/WASM) that renders briefing room interfaces in the browser.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    deployTarget: str(),
    isDeployed: bool(),
    vendorWasmCount: int(),
    deployedAt: ts(),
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

export const objMigrationTask = defineObject({
  apiName: "MigrationTask",
  displayName: "Migration Task",
  pluralDisplayName: "Migration Tasks",
  description: "A tracked migration task for transitioning artifacts between ontology versions or system states.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskName: str(),
    sourceWave: int(),
    targetWave: int(),
    isComplete: bool(),
    completedAt: ts(),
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

export const linkBriefingRoomHostModules = defineLink({
  apiName: "briefingRoomHostModules",
  one: {
    object: objBriefingRoom,
    metadata: {
      apiName: "hostModules",
      displayName: "hostModules",
      pluralDisplayName: "hostModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmHostModule,
    metadata: {
      apiName: "briefingRooms",
      displayName: "briefingRooms",
      pluralDisplayName: "briefingRooms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBriefingRoomSforms = defineLink({
  apiName: "briefingRoomSforms",
  one: {
    object: objBriefingRoom,
    metadata: {
      apiName: "sforms",
      displayName: "sforms",
      pluralDisplayName: "sforms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSform,
    metadata: {
      apiName: "briefingRooms",
      displayName: "briefingRooms",
      pluralDisplayName: "briefingRooms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSformRegistryEntries = defineLink({
  apiName: "sformRegistryEntries",
  one: {
    object: objKotobaSform,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "sforms",
      displayName: "sforms",
      pluralDisplayName: "sforms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewComponentBriefingRooms = defineLink({
  apiName: "appviewComponentBriefingRooms",
  one: {
    object: objAppviewComponent,
    metadata: {
      apiName: "briefingRooms",
      displayName: "briefingRooms",
      pluralDisplayName: "briefingRooms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBriefingRoom,
    metadata: {
      apiName: "appviewComponents",
      displayName: "appviewComponents",
      pluralDisplayName: "appviewComponents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationTaskBriefingRooms = defineLink({
  apiName: "migrationTaskBriefingRooms",
  one: {
    object: objMigrationTask,
    metadata: {
      apiName: "briefingRooms",
      displayName: "briefingRooms",
      pluralDisplayName: "briefingRooms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBriefingRoom,
    metadata: {
      apiName: "migrationTasks",
      displayName: "migrationTasks",
      pluralDisplayName: "migrationTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "networkAwaiAppBriefingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "networkAwaiAppBriefingGovernedRecords",
      displayName: "networkAwaiAppBriefingGovernedRecords",
      pluralDisplayName: "networkAwaiAppBriefingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBriefingRoom,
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
  apiName: "networkAwaiAppBriefingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "networkAwaiAppBriefingDomainItems",
      displayName: "networkAwaiAppBriefingDomainItems",
      pluralDisplayName: "networkAwaiAppBriefingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBriefingRoom,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishBriefingRoom = defineCreateObjectAction({
  objectType: objBriefingRoom,
  apiName: "publish-briefing-room",
  displayName: "Publish Briefing Room",
  description: "Publishes a briefing room, validating all linked WASM host modules and Kotoba S-forms before setting publicationStatus to published.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roomName: reqStr(),
    publicationStatus: reqStr(),
    lastPublishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyWasmProvenance = defineCreateObjectAction({
  objectType: objWasmHostModule,
  apiName: "verify-wasm-provenance",
  displayName: "Verify WASM Provenance",
  description: "Cryptographically verifies the .wasm.provenance.edn file and updates the provenanceVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    wasmFilePath: reqStr(),
    provenanceVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaSform = defineCreateObjectAction({
  objectType: objKotobaSform,
  apiName: "register-kotoba-sform",
  displayName: "Register Kotoba S-Form",
  description: "Registers a new Kotoba S-form specification and creates a corresponding registry entry with pending admission state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sformName: reqStr(),
    kotodamaVersion: reqStr(),
    schemaHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppviewComponent = defineCreateObjectAction({
  objectType: objAppviewComponent,
  apiName: "deploy-appview-component",
  displayName: "Deploy Appview Component",
  description: "Deploys the appview component to the specified target environment and updates the isDeployed flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    deployTarget: reqStr(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigrationTask = defineCreateObjectAction({
  objectType: objMigrationTask,
  apiName: "complete-migration-task",
  displayName: "Complete Migration Task",
  description: "Marks a migration task as complete, recording the completion timestamp and validating all affected briefing rooms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskName: reqStr(),
    sourceWave: reqInt(),
    targetWave: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
