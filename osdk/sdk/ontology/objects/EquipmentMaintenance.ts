import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace EquipmentMaintenance {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'equipmentType'
    | 'estimatedDurationHours'
    | 'executionMode'
    | 'governanceStatus'
    | 'isApproved'
    | 'maintenanceId'
    | 'scheduledDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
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
     *   display name: 'EquipmentType'
     */
    readonly equipmentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationHours'
     */
    readonly estimatedDurationHours: $PropType['double'] | undefined;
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
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceId'
     */
    readonly maintenanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EquipmentMaintenance, EquipmentMaintenance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentMaintenance.Props = keyof EquipmentMaintenance.Props,
  > = $Osdk.Instance<EquipmentMaintenance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentMaintenance.Props = keyof EquipmentMaintenance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EquipmentMaintenance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EquipmentMaintenance';
  primaryKeyApiName: 'maintenanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EquipmentMaintenance.ObjectSet;
    props: EquipmentMaintenance.Props;
    linksType: EquipmentMaintenance.Links;
    strictProps: EquipmentMaintenance.StrictProps;
    requiredProps: 'maintenanceId';
    apiName: 'EquipmentMaintenance';
    description: 'A proposed maintenance schedule entry for cutting, sewing, or molding equipment.';
    displayName: 'Equipment Maintenance Schedule';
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
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'maintenanceId';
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
       *   display name: 'EquipmentType'
       */
      equipmentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationHours'
       */
      estimatedDurationHours: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceId'
       */
      maintenanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.EquipmentMaintenance';
    status: 'ACTIVE';
    titleProperty: 'maintenanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const EquipmentMaintenance = {
  type: 'object',
  apiName: 'EquipmentMaintenance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'maintenanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EquipmentMaintenance',
  },
} satisfies EquipmentMaintenance & { internalDoNotUseMetadata: { rid: string } } as EquipmentMaintenance;
