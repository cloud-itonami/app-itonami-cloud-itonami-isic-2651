import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchShipmentOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carrier: {
      displayName: 'Carrier';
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
    destination: {
      displayName: 'Destination';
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
    estimatedDelivery: {
      displayName: 'EstimatedDelivery';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isShipped: {
      displayName: 'IsShipped';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderCode: {
      displayName: 'OrderCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippedAt: {
      displayName: 'ShippedAt';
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
   * Mark a shipment order as shipped, recording the carrier, destination, and dispatch timestamp.
   */
  export interface Params {
    readonly carrier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destination: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDelivery?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isShipped?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderCode: ActionParam.PrimitiveType<'string'>;

    readonly shippedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a shipment order as shipped, recording the carrier, destination, and dispatch timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchShipmentOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchShipmentOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a shipment order as shipped, recording the carrier, destination, and dispatch timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} carrier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destination
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [estimatedDelivery]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isShipped]
 * @param {ActionParam.PrimitiveType<"string">} orderCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [shippedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchShipmentOrder extends ActionDefinition<dispatchShipmentOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchShipmentOrder';
    description: 'Mark a shipment order as shipped, recording the carrier, destination, and dispatch timestamp.';
    displayName: 'Dispatch Shipment Order';
    modifiedEntities: {
      ShipmentOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchShipmentOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-shipment-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-shipment-order';

    signatures: dispatchShipmentOrder.Signatures;
  };
  apiName: 'dispatchShipmentOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-shipment-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchShipmentOrder: dispatchShipmentOrder = {
  apiName: 'dispatchShipmentOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-shipment-order',
  osdkMetadata: $osdkMetadata,
};
