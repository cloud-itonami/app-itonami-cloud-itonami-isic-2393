import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleKilnMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    kilnId: {
      displayName: 'KilnId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kilnType: {
      displayName: 'KilnType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxTemperatureCelsius: {
      displayName: 'MaxTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Record a maintenance event for a kiln line and update the last-maintenance timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kilnId: ActionParam.PrimitiveType<'string'>;

    readonly kilnType: ActionParam.PrimitiveType<'string'>;

    readonly lastMaintenanceAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxTemperatureCelsius: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a maintenance event for a kiln line and update the last-maintenance timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleKilnMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleKilnMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a maintenance event for a kiln line and update the last-maintenance timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"string">} kilnId
 * @param {ActionParam.PrimitiveType<"string">} kilnType
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceAt]
 * @param {ActionParam.PrimitiveType<"integer">} maxTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleKilnMaintenance extends ActionDefinition<scheduleKilnMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleKilnMaintenance';
    description: 'Record a maintenance event for a kiln line and update the last-maintenance timestamp.';
    displayName: 'Schedule Kiln Maintenance';
    modifiedEntities: {
      KilnLine: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleKilnMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-kiln-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-kiln-maintenance';

    signatures: scheduleKilnMaintenance.Signatures;
  };
  apiName: 'scheduleKilnMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-kiln-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleKilnMaintenance: scheduleKilnMaintenance = {
  apiName: 'scheduleKilnMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-kiln-maintenance',
  osdkMetadata: $osdkMetadata,
};
