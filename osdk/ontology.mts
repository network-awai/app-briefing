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
  description: "Common governed interface for network-awai/app-briefing under ADR-2608130100 and ADR-0093.",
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

export const objBriefingRoom = defineObject({
  apiName: "BriefingRoom",
  displayName: "Briefing Room",
  pluralDisplayName: "Briefing Rooms",
  description: "A logical briefing session or room defined in the aiueos domain, backed by Clojure and WASM artefacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roomName: str(),
    roomEdnPath: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmHostModule = defineObject({
  apiName: "WasmHostModule",
  displayName: "WASM Host Module",
  pluralDisplayName: "WASM Host Modules",
  description: "A compiled WebAssembly host module (e.g. host_cadence, host_lexicon) with provenance and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    wasmFilePath: str(),
    provenanceEdnPath: str(),
    publicationEdnPath: str(),
    buildTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSform = defineObject({
  apiName: "KotobaSform",
  displayName: "Kotoba S-Form",
  pluralDisplayName: "Kotoba S-Forms",
  description: "A Kotoba S-form specification used for structured data exchange between Clojure and TypeScript runtimes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formName: str(),
    kotodamaJsonldPath: str(),
    schemaVersion: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewComponent = defineObject({
  apiName: "AppviewComponent",
  displayName: "Appview Component",
  pluralDisplayName: "Appview Components",
  description: "A deployable appview component (Svelte SPA or MCP component) that renders briefing data in the browser.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    componentType: str(),
    wranglerConfigPath: str(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "An entry in the Kotoba TypeScript registry that maps S-form names to their runtime handlers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registeredFormName: str(),
    handlerModulePath: str(),
    registrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationTask = defineObject({
  apiName: "MigrationTask",
  displayName: "Migration Task",
  pluralDisplayName: "Migration Tasks",
  description: "A tracked migration task from the migration.edn backlog, used to coordinate upgrades across Clojure, WASM, and TypeScript layers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    sourceLayer: str(),
    targetLayer: str(),
    isComplete: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkWasmHostModuleSforms = defineLink({
  apiName: "wasmHostModuleSforms",
  one: {
    object: objWasmHostModule,
    metadata: {
      apiName: "sForms",
      displayName: "sForms",
      pluralDisplayName: "sForms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSform,
    metadata: {
      apiName: "hostModules",
      displayName: "hostModules",
      pluralDisplayName: "hostModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewComponentWasmModules = defineLink({
  apiName: "appviewComponentWasmModules",
  one: {
    object: objAppviewComponent,
    metadata: {
      apiName: "wasmModules",
      displayName: "wasmModules",
      pluralDisplayName: "wasmModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmHostModule,
    metadata: {
      apiName: "appviewComponents",
      displayName: "appviewComponents",
      pluralDisplayName: "appviewComponents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaSformRegistryEntries = defineLink({
  apiName: "kotobaSformRegistryEntries",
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
      apiName: "sForms",
      displayName: "sForms",
      pluralDisplayName: "sForms",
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

export const actionPublishBriefingRoom = defineCreateObjectAction({
  objectType: objBriefingRoom,
  apiName: "publish-briefing-room",
  displayName: "Publish Briefing Room",
  description: "Marks a briefing room as active and triggers WASM host module validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roomName: reqStr(),
    roomEdnPath: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaSForm = defineCreateObjectAction({
  objectType: objKotobaSform,
  apiName: "register-kotoba-s-form",
  displayName: "Register Kotoba S-Form",
  description: "Registers a Kotoba S-form specification in the Kotoba registry and validates its schema.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formName: reqStr(),
    kotodamaJsonldPath: reqStr(),
    schemaVersion: reqStr(),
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
  description: "Initiates deployment of an appview component via Wrangler, verifying WASM vendor integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    componentType: reqStr(),
    wranglerConfigPath: reqStr(),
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
  description: "Marks a migration task as complete and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    sourceLayer: reqStr(),
    targetLayer: reqStr(),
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
  description: "Runs the verify-vendor-wasm script to validate provenance and publication metadata for a WASM module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    wasmFilePath: reqStr(),
    provenanceEdnPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
