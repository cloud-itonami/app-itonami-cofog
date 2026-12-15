import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerServiceActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cofogCode: {
      displayName: 'CofogCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    implementationStatus: {
      displayName: 'ImplementationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCataloguedAt: {
      displayName: 'LastCataloguedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    originType: {
      displayName: 'OriginType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    slug: {
      displayName: 'Slug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new COFOG-coded service actor entry in the catalogue, linking it to its governance component and COFOG classification code.
   */
  export interface Params {
    readonly cofogCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly implementationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCataloguedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly originType: ActionParam.PrimitiveType<'string'>;

    readonly slug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new COFOG-coded service actor entry in the catalogue, linking it to its governance component and COFOG classification code.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerServiceActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerServiceActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new COFOG-coded service actor entry in the catalogue, linking it to its governance component and COFOG classification code.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cofogCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [implementationStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCataloguedAt]
 * @param {ActionParam.PrimitiveType<"string">} originType
 * @param {ActionParam.PrimitiveType<"string">} slug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerServiceActor extends ActionDefinition<registerServiceActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerServiceActor';
    description: 'Register a new COFOG-coded service actor entry in the catalogue, linking it to its governance component and COFOG classification code.';
    displayName: 'Register Service Actor';
    modifiedEntities: {
      ServiceActor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerServiceActor.ParamsDefinition;
    rid: 'ri.action.register-service-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-service-actor';

    signatures: registerServiceActor.Signatures;
  };
  apiName: 'registerServiceActor';
  type: 'action';
  unsanitizedApiName: 'register-service-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerServiceActor: registerServiceActor = {
  apiName: 'registerServiceActor',
  type: 'action',
  unsanitizedApiName: 'register-service-actor',
  osdkMetadata: $osdkMetadata,
};
