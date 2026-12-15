import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceActor } from './ServiceActor.js';
import type { AuthorityPolicy } from './AuthorityPolicy.js';
import type { KotodamaManifest } from './KotodamaManifest.js';
import type { ArchitectureDecisionRecord } from './ArchitectureDecisionRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GovernanceComponent {
  export type PropertyKeys =
    | 'componentCode'
    | 'componentName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasAuthorityRegistry'
    | 'hasKotodamaManifest'
    | 'hasPolicyEdn'
    | 'registeredAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly decisionRecords: ArchitectureDecisionRecord.ObjectSet;
    readonly manifests: KotodamaManifest.ObjectSet;
    readonly policies: AuthorityPolicy.ObjectSet;
    readonly serviceActors: ServiceActor.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComponentCode'
     */
    readonly componentCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComponentName'
     */
    readonly componentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasAuthorityRegistry'
     */
    readonly hasAuthorityRegistry: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasKotodamaManifest'
     */
    readonly hasKotodamaManifest: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasPolicyEdn'
     */
    readonly hasPolicyEdn: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GovernanceComponent, GovernanceComponent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceComponent.Props = keyof GovernanceComponent.Props,
  > = $Osdk.Instance<GovernanceComponent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceComponent.Props = keyof GovernanceComponent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernanceComponent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernanceComponent';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernanceComponent.ObjectSet;
    props: GovernanceComponent.Props;
    linksType: GovernanceComponent.Links;
    strictProps: GovernanceComponent.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GovernanceComponent';
    description: 'A governance component within the COFOG catalogue tree, such as the executive, civil, military, or foreign component directories.';
    displayName: 'Governance Component';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      decisionRecords: $ObjectMetadata.Link<ArchitectureDecisionRecord, true>;
      manifests: $ObjectMetadata.Link<KotodamaManifest, true>;
      policies: $ObjectMetadata.Link<AuthorityPolicy, true>;
      serviceActors: $ObjectMetadata.Link<ServiceActor, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComponentCode'
       */
      componentCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComponentName'
       */
      componentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasAuthorityRegistry'
       */
      hasAuthorityRegistry: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasKotodamaManifest'
       */
      hasKotodamaManifest: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasPolicyEdn'
       */
      hasPolicyEdn: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GovernanceComponent';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernanceComponent = {
  type: 'object',
  apiName: 'GovernanceComponent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernanceComponent',
  },
} satisfies GovernanceComponent & { internalDoNotUseMetadata: { rid: string } } as GovernanceComponent;
