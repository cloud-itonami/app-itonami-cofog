import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acceptArchitectureDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptedAt: {
      displayName: 'AcceptedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    adrNumber: {
      displayName: 'AdrNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    adrPath: {
      displayName: 'AdrPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adrTitle: {
      displayName: 'AdrTitle';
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
    isAccepted: {
      displayName: 'IsAccepted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Mark an ADR as accepted, recording the acceptance timestamp and updating the governance component's decision log.
   */
  export interface Params {
    readonly acceptedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly adrNumber: ActionParam.PrimitiveType<'integer'>;

    readonly adrPath: ActionParam.PrimitiveType<'string'>;

    readonly adrTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccepted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an ADR as accepted, recording the acceptance timestamp and updating the governance component's decision log.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acceptArchitectureDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acceptArchitectureDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an ADR as accepted, recording the acceptance timestamp and updating the governance component's decision log.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [acceptedAt]
 * @param {ActionParam.PrimitiveType<"integer">} adrNumber
 * @param {ActionParam.PrimitiveType<"string">} adrPath
 * @param {ActionParam.PrimitiveType<"string">} adrTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAccepted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acceptArchitectureDecision extends ActionDefinition<acceptArchitectureDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acceptArchitectureDecision';
    description: "Mark an ADR as accepted, recording the acceptance timestamp and updating the governance component's decision log.";
    displayName: 'Accept Architecture Decision';
    modifiedEntities: {
      ArchitectureDecisionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: acceptArchitectureDecision.ParamsDefinition;
    rid: 'ri.action.accept-architecture-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'accept-architecture-decision';

    signatures: acceptArchitectureDecision.Signatures;
  };
  apiName: 'acceptArchitectureDecision';
  type: 'action';
  unsanitizedApiName: 'accept-architecture-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const acceptArchitectureDecision: acceptArchitectureDecision = {
  apiName: 'acceptArchitectureDecision',
  type: 'action',
  unsanitizedApiName: 'accept-architecture-decision',
  osdkMetadata: $osdkMetadata,
};
