import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignRegionalShop {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    copies: {
      displayName: 'Copies';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationAddress: {
      displayName: 'DestinationAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentRef: {
      displayName: 'DocumentRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    paperSize: {
      displayName: 'PaperSize';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Assigns a regional print shop to a pending print job based on destination address proximity and shop capacity.
   */
  export interface Params {
    readonly copies: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationAddress: ActionParam.PrimitiveType<'string'>;

    readonly documentRef: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly paperSize?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a regional print shop to a pending print job based on destination address proximity and shop capacity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignRegionalShop.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignRegionalShop.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a regional print shop to a pending print job based on destination address proximity and shop capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} copies
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationAddress
 * @param {ActionParam.PrimitiveType<"string">} documentRef
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [paperSize]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignRegionalShop extends ActionDefinition<assignRegionalShop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignRegionalShop';
    description: 'Assigns a regional print shop to a pending print job based on destination address proximity and shop capacity.';
    displayName: 'Assign Regional Shop';
    modifiedEntities: {
      PrintJob: {
        created: true;
        modified: false;
      };
    };
    parameters: assignRegionalShop.ParamsDefinition;
    rid: 'ri.action.assign-regional-shop';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-regional-shop';

    signatures: assignRegionalShop.Signatures;
  };
  apiName: 'assignRegionalShop';
  type: 'action';
  unsanitizedApiName: 'assign-regional-shop';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignRegionalShop: assignRegionalShop = {
  apiName: 'assignRegionalShop',
  type: 'action',
  unsanitizedApiName: 'assign-regional-shop',
  osdkMetadata: $osdkMetadata,
};
