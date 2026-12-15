import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateKotodamaManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentCode: {
      displayName: 'ComponentCode';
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
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestPath: {
      displayName: 'ManifestPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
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
    validatedAt: {
      displayName: 'ValidatedAt';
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
   * Run schema validation against a kotodama.jsonld manifest and update its validity status and validation timestamp.
   */
  export interface Params {
    readonly componentCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestPath: ActionParam.PrimitiveType<'string'>;

    readonly schemaVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run schema validation against a kotodama.jsonld manifest and update its validity status and validation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateKotodamaManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateKotodamaManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run schema validation against a kotodama.jsonld manifest and update its validity status and validation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} manifestPath
 * @param {ActionParam.PrimitiveType<"string">} schemaVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateKotodamaManifest extends ActionDefinition<validateKotodamaManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKotodamaManifest';
    description: 'Run schema validation against a kotodama.jsonld manifest and update its validity status and validation timestamp.';
    displayName: 'Validate Kotodama Manifest';
    modifiedEntities: {
      KotodamaManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: validateKotodamaManifest.ParamsDefinition;
    rid: 'ri.action.validate-kotodama-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-kotodama-manifest';

    signatures: validateKotodamaManifest.Signatures;
  };
  apiName: 'validateKotodamaManifest';
  type: 'action';
  unsanitizedApiName: 'validate-kotodama-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateKotodamaManifest: validateKotodamaManifest = {
  apiName: 'validateKotodamaManifest',
  type: 'action',
  unsanitizedApiName: 'validate-kotodama-manifest',
  osdkMetadata: $osdkMetadata,
};
