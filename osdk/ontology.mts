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
  description: "Common governed interface for cloud-itonami/app-itonami-cofog under ADR-2608130100 and ADR-0093.",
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

export const objServiceActor = defineObject({
  apiName: "ServiceActor",
  displayName: "Service Actor",
  pluralDisplayName: "Service Actors",
  description: "A public-service actor entry in the COFOG catalogue, representing either a legacy etzhayyim service or its TS-native migration target.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cofogCode: str(),
    slug: str(),
    originType: str(),
    implementationStatus: str(),
    isOperational: bool(),
    lastCataloguedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceComponent = defineObject({
  apiName: "GovernanceComponent",
  displayName: "Governance Component",
  pluralDisplayName: "Governance Components",
  description: "A governance component within the COFOG catalogue tree, such as the executive, civil, military, or foreign component directories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentCode: str(),
    componentName: str(),
    hasKotodamaManifest: bool(),
    hasPolicyEdn: bool(),
    hasAuthorityRegistry: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEtzhayyimLegacyService = defineObject({
  apiName: "EtzhayyimLegacyService",
  displayName: "Etzhayyim Legacy Service",
  pluralDisplayName: "Etzhayyim Legacy Services",
  description: "A legacy service extracted from the etzhayyim codebase, frozen as a catalogue entry with no active implementation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legacyServiceName: str(),
    cofogCode: str(),
    frozenAt: ts(),
    hasMigrationTarget: bool(),
    migrationTargetId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthorityPolicy = defineObject({
  apiName: "AuthorityPolicy",
  displayName: "Authority Policy",
  pluralDisplayName: "Authority Policys",
  description: "A governance policy document (policy.edn, authority-policy.edn, storage-policy.edn) that governs access and operation within a COFOG component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyType: str(),
    policyEdnPath: str(),
    isActive: bool(),
    enforcedAt: ts(),
    providerCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaManifest = defineObject({
  apiName: "KotodamaManifest",
  displayName: "Kotodama Manifest",
  pluralDisplayName: "Kotodama Manifests",
  description: "A kotodama.jsonld manifest file that declares the S-form ontology specification for a COFOG component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestPath: str(),
    componentCode: str(),
    schemaVersion: str(),
    isValid: bool(),
    validatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchitectureDecisionRecord = defineObject({
  apiName: "ArchitectureDecisionRecord",
  displayName: "Architecture Decision Record",
  pluralDisplayName: "Architecture Decision Records",
  description: "An ADR document within a COFOG component that records a significant architectural or governance decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adrNumber: int(),
    adrTitle: str(),
    adrPath: str(),
    isAccepted: bool(),
    acceptedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCofogCodeToServiceActor = defineLink({
  apiName: "cofogCodeToServiceActor",
  one: {
    object: objGovernanceComponent,
    metadata: {
      apiName: "serviceActors",
      displayName: "serviceActors",
      pluralDisplayName: "serviceActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceActor,
    metadata: {
      apiName: "governanceComponent",
      displayName: "governanceComponent",
      pluralDisplayName: "governanceComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLegacyServiceMigration = defineLink({
  apiName: "legacyServiceMigration",
  one: {
    object: objEtzhayyimLegacyService,
    metadata: {
      apiName: "migrationTargets",
      displayName: "migrationTargets",
      pluralDisplayName: "migrationTargets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceActor,
    metadata: {
      apiName: "legacySource",
      displayName: "legacySource",
      pluralDisplayName: "legacySource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentHasPolicy = defineLink({
  apiName: "componentHasPolicy",
  one: {
    object: objGovernanceComponent,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorityPolicy,
    metadata: {
      apiName: "governanceComponent",
      displayName: "governanceComponent",
      pluralDisplayName: "governanceComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentHasManifest = defineLink({
  apiName: "componentHasManifest",
  one: {
    object: objGovernanceComponent,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "governanceComponent",
      displayName: "governanceComponent",
      pluralDisplayName: "governanceComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentHasAdr = defineLink({
  apiName: "componentHasAdr",
  one: {
    object: objGovernanceComponent,
    metadata: {
      apiName: "decisionRecords",
      displayName: "decisionRecords",
      pluralDisplayName: "decisionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArchitectureDecisionRecord,
    metadata: {
      apiName: "governanceComponent",
      displayName: "governanceComponent",
      pluralDisplayName: "governanceComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterServiceActor = defineCreateObjectAction({
  objectType: objServiceActor,
  apiName: "register-service-actor",
  displayName: "Register Service Actor",
  description: "Register a new COFOG-coded service actor entry in the catalogue, linking it to its governance component and COFOG classification code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cofogCode: reqStr(),
    slug: reqStr(),
    originType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFreezeLegacyService = defineCreateObjectAction({
  objectType: objEtzhayyimLegacyService,
  apiName: "freeze-legacy-service",
  displayName: "Freeze Legacy Service",
  description: "Freeze an etzhayyim legacy service into the catalogue, recording its COFOG code and marking it as non-operational.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legacyServiceName: reqStr(),
    cofogCode: reqStr(),
    frozenAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotodamaManifest = defineCreateObjectAction({
  objectType: objKotodamaManifest,
  apiName: "validate-kotodama-manifest",
  displayName: "Validate Kotodama Manifest",
  description: "Run schema validation against a kotodama.jsonld manifest and update its validity status and validation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestPath: reqStr(),
    componentCode: reqStr(),
    schemaVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcceptArchitectureDecision = defineCreateObjectAction({
  objectType: objArchitectureDecisionRecord,
  apiName: "accept-architecture-decision",
  displayName: "Accept Architecture Decision",
  description: "Mark an ADR as accepted, recording the acceptance timestamp and updating the governance component's decision log.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adrNumber: reqInt(),
    adrTitle: reqStr(),
    adrPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateAuthorityPolicy = defineCreateObjectAction({
  objectType: objAuthorityPolicy,
  apiName: "activate-authority-policy",
  displayName: "Activate Authority Policy",
  description: "Activate a governance policy for a component, validating provider registrations and updating the enforcement timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyType: reqStr(),
    policyEdnPath: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
