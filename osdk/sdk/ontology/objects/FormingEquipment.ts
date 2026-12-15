import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type { SafetyConcern } from './SafetyConcern.js';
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

export namespace FormingEquipment {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'equipmentId'
    | 'executionMode'
    | 'formingMethod'
    | 'governanceStatus'
    | 'lastCalibratedAt'
    | 'needsCalibration'
    | 'productionRatePerHour'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly productionBatches: $SingleLinkAccessor<ProductionBatch>;
    readonly safetyConcerns: $SingleLinkAccessor<SafetyConcern>;
  }

  export interface Props {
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
     *   display name: 'EquipmentId'
     */
    readonly equipmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FormingMethod'
     */
    readonly formingMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCalibratedAt'
     */
    readonly lastCalibratedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NeedsCalibration'
     */
    readonly needsCalibration: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionRatePerHour'
     */
    readonly productionRatePerHour: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FormingEquipment, FormingEquipment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FormingEquipment.Props = keyof FormingEquipment.Props,
  > = $Osdk.Instance<FormingEquipment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FormingEquipment.Props = keyof FormingEquipment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FormingEquipment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FormingEquipment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FormingEquipment.ObjectSet;
    props: FormingEquipment.Props;
    linksType: FormingEquipment.Links;
    strictProps: FormingEquipment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FormingEquipment';
    description: 'Equipment used to shape raw ceramic materials (jigger, jolley, RAM press, or slip-cast mould).';
    displayName: 'Forming Equipment';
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
      productionBatches: $ObjectMetadata.Link<ProductionBatch, false>;
      safetyConcerns: $ObjectMetadata.Link<SafetyConcern, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EquipmentId'
       */
      equipmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormingMethod'
       */
      formingMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCalibratedAt'
       */
      lastCalibratedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NeedsCalibration'
       */
      needsCalibration: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionRatePerHour'
       */
      productionRatePerHour: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.FormingEquipment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FormingEquipment = {
  type: 'object',
  apiName: 'FormingEquipment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FormingEquipment',
  },
} satisfies FormingEquipment & { internalDoNotUseMetadata: { rid: string } } as FormingEquipment;
