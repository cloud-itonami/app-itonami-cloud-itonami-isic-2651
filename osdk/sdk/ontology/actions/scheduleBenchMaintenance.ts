import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleBenchMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    benchCode: {
      displayName: 'BenchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    benchType: {
      displayName: 'BenchType';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibrationDate: {
      displayName: 'LastCalibrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    maintenanceStatus: {
      displayName: 'MaintenanceStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    nextCalibrationDue: {
      displayName: 'NextCalibrationDue';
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
   * Set or update the next calibration due date and maintenance status for a calibration bench.
   */
  export interface Params {
    readonly benchCode: ActionParam.PrimitiveType<'string'>;

    readonly benchType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly maintenanceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly nextCalibrationDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set or update the next calibration due date and maintenance status for a calibration bench.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleBenchMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleBenchMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set or update the next calibration due date and maintenance status for a calibration bench.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} benchCode
 * @param {ActionParam.PrimitiveType<"string">} benchType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibrationDate
 * @param {ActionParam.PrimitiveType<"string">} [maintenanceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextCalibrationDue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleBenchMaintenance extends ActionDefinition<scheduleBenchMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleBenchMaintenance';
    description: 'Set or update the next calibration due date and maintenance status for a calibration bench.';
    displayName: 'Schedule Bench Maintenance';
    modifiedEntities: {
      CalibrationBench: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleBenchMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-bench-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-bench-maintenance';

    signatures: scheduleBenchMaintenance.Signatures;
  };
  apiName: 'scheduleBenchMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-bench-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleBenchMaintenance: scheduleBenchMaintenance = {
  apiName: 'scheduleBenchMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-bench-maintenance',
  osdkMetadata: $osdkMetadata,
};
