import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployAppviewComponent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentName: {
      displayName: 'ComponentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentType: {
      displayName: 'ComponentType';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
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
    wranglerConfigPath: {
      displayName: 'WranglerConfigPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates deployment of an appview component via Wrangler, verifying WASM vendor integrity.
   */
  export interface Params {
    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly componentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wranglerConfigPath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates deployment of an appview component via Wrangler, verifying WASM vendor integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployAppviewComponent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployAppviewComponent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates deployment of an appview component via Wrangler, verifying WASM vendor integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"string">} componentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wranglerConfigPath
 */
export interface deployAppviewComponent extends ActionDefinition<deployAppviewComponent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployAppviewComponent';
    description: 'Initiates deployment of an appview component via Wrangler, verifying WASM vendor integrity.';
    displayName: 'Deploy Appview Component';
    modifiedEntities: {
      AppviewComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: deployAppviewComponent.ParamsDefinition;
    rid: 'ri.action.deploy-appview-component';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-appview-component';

    signatures: deployAppviewComponent.Signatures;
  };
  apiName: 'deployAppviewComponent';
  type: 'action';
  unsanitizedApiName: 'deploy-appview-component';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployAppviewComponent: deployAppviewComponent = {
  apiName: 'deployAppviewComponent',
  type: 'action',
  unsanitizedApiName: 'deploy-appview-component',
  osdkMetadata: $osdkMetadata,
};
