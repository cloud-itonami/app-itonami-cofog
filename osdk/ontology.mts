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

export const objServiceActor = defineObject({
  apiName: "ServiceActor",
  displayName: "Service Actor",
  pluralDisplayName: "Service Actors",
  description: "A single public-service actor entry in the COFOG catalogue, either a legacy etzhayyim service or its TS-native migration target.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cofogCode: str(),
    actorName: str(),
    originSystem: str(),
    isImplemented: bool(),
    migrationStatus: str(),
    lastUpdated: ts(),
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

export const objCofogClassification = defineObject({
  apiName: "CofogClassification",
  displayName: "COFOG Classification",
  pluralDisplayName: "COFOG Classifications",
  description: "A UN COFOG functional classification node used to categorise service actors by government function.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cofogCode: str(),
    cofogLabel: str(),
    cofogLevel: int(),
    parentCode: str(),
    isLeaf: bool(),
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

export const objGovernancePolicy = defineObject({
  apiName: "GovernancePolicy",
  displayName: "Governance Policy",
  pluralDisplayName: "Governance Policys",
  description: "A policy document (EDN or ADR) that governs the admission, execution, and egress posture of service actors within a component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyType: str(),
    policyName: str(),
    effectiveFrom: ts(),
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

export const objComponentManifest = defineObject({
  apiName: "ComponentManifest",
  displayName: "Component Manifest",
  pluralDisplayName: "Component Manifests",
  description: "A kotodama.jsonld manifest that declares a component's identity, dependencies, and governance bindings within the COFOG catalogue tree.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentId: str(),
    manifestVersion: str(),
    hasImplementation: bool(),
    dependencyCount: int(),
    lastSynced: ts(),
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

export const objAuthorityRegistry = defineObject({
  apiName: "AuthorityRegistry",
  displayName: "Authority Registry",
  pluralDisplayName: "Authority Registrys",
  description: "A registry entry mapping a governance authority to its verification scope and trust level within a component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityId: str(),
    trustLevel: str(),
    verificationScope: str(),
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

export const objResilienceCheckpoint = defineObject({
  apiName: "ResilienceCheckpoint",
  displayName: "Resilience Checkpoint",
  pluralDisplayName: "Resilience Checkpoints",
  description: "A checkpoint record tracking the passive-resilience coverage state of a service actor or component against ADR-defined recovery points.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkpointName: str(),
    coverageRatio: dbl(),
    isPassive: bool(),
    lastEvaluated: ts(),
    maturityLevel: str(),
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

export const linkClassifiedByCofog = defineLink({
  apiName: "classifiedByCofog",
  one: {
    object: objServiceActor,
    metadata: {
      apiName: "classifiedActors",
      displayName: "classifiedActors",
      pluralDisplayName: "classifiedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCofogClassification,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByPolicy = defineLink({
  apiName: "governedByPolicy",
  one: {
    object: objComponentManifest,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernancePolicy,
    metadata: {
      apiName: "governedComponent",
      displayName: "governedComponent",
      pluralDisplayName: "governedComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegisteredUnderAuthority = defineLink({
  apiName: "registeredUnderAuthority",
  one: {
    object: objGovernancePolicy,
    metadata: {
      apiName: "registeredAuthorities",
      displayName: "registeredAuthorities",
      pluralDisplayName: "registeredAuthorities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorityRegistry,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonitoredByCheckpoint = defineLink({
  apiName: "monitoredByCheckpoint",
  one: {
    object: objServiceActor,
    metadata: {
      apiName: "resilienceCheckpoints",
      displayName: "resilienceCheckpoints",
      pluralDisplayName: "resilienceCheckpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceCheckpoint,
    metadata: {
      apiName: "monitoredActor",
      displayName: "monitoredActor",
      pluralDisplayName: "monitoredActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclaredInManifest = defineLink({
  apiName: "declaredInManifest",
  one: {
    object: objServiceActor,
    metadata: {
      apiName: "manifestEntries",
      displayName: "manifestEntries",
      pluralDisplayName: "manifestEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComponentManifest,
    metadata: {
      apiName: "declaringManifest",
      displayName: "declaringManifest",
      pluralDisplayName: "declaringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cofogServiceCatalogueToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "cofogServiceCatalogueGovernedRecords",
      displayName: "cofogServiceCatalogueGovernedRecords",
      pluralDisplayName: "cofogServiceCatalogueGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceActor,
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
  apiName: "cofogServiceCatalogueToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "cofogServiceCatalogueDomainItems",
      displayName: "cofogServiceCatalogueDomainItems",
      pluralDisplayName: "cofogServiceCatalogueDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterServiceActor = defineCreateObjectAction({
  objectType: objServiceActor,
  apiName: "register-service-actor",
  displayName: "Register Service Actor",
  description: "Create a new service actor entry in the COFOG catalogue with a specified COFOG code and origin system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cofogCode: reqStr(),
    actorName: reqStr(),
    originSystem: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteMigrationStatus = defineCreateObjectAction({
  objectType: objServiceActor,
  apiName: "promote-migration-status",
  displayName: "Promote Migration Status",
  description: "Advance the migration status of a service actor from pending to in-progress or migrated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cofogCode: reqStr(),
    actorName: reqStr(),
    originSystem: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateGovernancePolicy = defineCreateObjectAction({
  objectType: objGovernancePolicy,
  apiName: "validate-governance-policy",
  displayName: "Validate Governance Policy",
  description: "Recompute the SHA-256 validation digest for a governance policy and bind it to VALIDATE_AND_EXECUTE admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyType: reqStr(),
    policyName: reqStr(),
    effectiveFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateAuthorityRegistry = defineCreateObjectAction({
  objectType: objAuthorityRegistry,
  apiName: "activate-authority-registry",
  displayName: "Activate Authority Registry",
  description: "Set an authority registry entry to active status, enabling its verification scope for governed components.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorityId: reqStr(),
    trustLevel: reqStr(),
    verificationScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateResilienceCheckpoint = defineCreateObjectAction({
  objectType: objResilienceCheckpoint,
  apiName: "evaluate-resilience-checkpoint",
  displayName: "Evaluate Resilience Checkpoint",
  description: "Run a passive-resilience coverage evaluation and update the coverage ratio and last-evaluated timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkpointName: reqStr(),
    coverageRatio: reqDbl(),
    isPassive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
