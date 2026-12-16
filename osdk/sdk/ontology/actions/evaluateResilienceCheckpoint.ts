import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateResilienceCheckpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkpointName: {
      displayName: 'CheckpointName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coverageRatio: {
      displayName: 'CoverageRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isPassive: {
      displayName: 'IsPassive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluated: {
      displayName: 'LastEvaluated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Run a passive-resilience coverage evaluation and update the coverage ratio and last-evaluated timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkpointName: ActionParam.PrimitiveType<'string'>;

    readonly coverageRatio: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maturityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a passive-resilience coverage evaluation and update the coverage ratio and last-evaluated timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateResilienceCheckpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateResilienceCheckpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a passive-resilience coverage evaluation and update the coverage ratio and last-evaluated timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} checkpointName
 * @param {ActionParam.PrimitiveType<"double">} coverageRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPassive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluated]
 * @param {ActionParam.PrimitiveType<"string">} [maturityLevel]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateResilienceCheckpoint extends ActionDefinition<evaluateResilienceCheckpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateResilienceCheckpoint';
    description: 'Run a passive-resilience coverage evaluation and update the coverage ratio and last-evaluated timestamp.';
    displayName: 'Evaluate Resilience Checkpoint';
    modifiedEntities: {
      ResilienceCheckpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateResilienceCheckpoint.ParamsDefinition;
    rid: 'ri.action.evaluate-resilience-checkpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-resilience-checkpoint';

    signatures: evaluateResilienceCheckpoint.Signatures;
  };
  apiName: 'evaluateResilienceCheckpoint';
  type: 'action';
  unsanitizedApiName: 'evaluate-resilience-checkpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateResilienceCheckpoint: evaluateResilienceCheckpoint = {
  apiName: 'evaluateResilienceCheckpoint',
  type: 'action',
  unsanitizedApiName: 'evaluate-resilience-checkpoint',
  osdkMetadata: $osdkMetadata,
};
