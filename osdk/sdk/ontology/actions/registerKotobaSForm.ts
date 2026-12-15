import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerKotobaSForm {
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
    formName: {
      displayName: 'FormName';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kotodamaJsonldPath: {
      displayName: 'KotodamaJsonldPath';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a Kotoba S-form specification in the Kotoba registry and validates its schema.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kotodamaJsonldPath: ActionParam.PrimitiveType<'string'>;

    readonly schemaVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a Kotoba S-form specification in the Kotoba registry and validates its schema.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerKotobaSForm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerKotobaSForm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a Kotoba S-form specification in the Kotoba registry and validates its schema.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} formName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} kotodamaJsonldPath
 * @param {ActionParam.PrimitiveType<"string">} schemaVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerKotobaSForm extends ActionDefinition<registerKotobaSForm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerKotobaSForm';
    description: 'Registers a Kotoba S-form specification in the Kotoba registry and validates its schema.';
    displayName: 'Register Kotoba S-Form';
    modifiedEntities: {
      KotobaSform: {
        created: true;
        modified: false;
      };
    };
    parameters: registerKotobaSForm.ParamsDefinition;
    rid: 'ri.action.register-kotoba-s-form';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-kotoba-s-form';

    signatures: registerKotobaSForm.Signatures;
  };
  apiName: 'registerKotobaSForm';
  type: 'action';
  unsanitizedApiName: 'register-kotoba-s-form';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerKotobaSForm: registerKotobaSForm = {
  apiName: 'registerKotobaSForm',
  type: 'action',
  unsanitizedApiName: 'register-kotoba-s-form',
  osdkMetadata: $osdkMetadata,
};
