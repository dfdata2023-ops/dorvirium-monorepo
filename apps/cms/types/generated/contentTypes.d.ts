import type { Schema, Struct } from '@strapi/strapi';

export interface AdminApiToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_tokens';
  info: {
    description: '';
    displayName: 'Api Token';
    name: 'Api Token';
    pluralName: 'api-tokens';
    singularName: 'api-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    encryptedKey: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'read-only'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_token_permissions';
  info: {
    description: '';
    displayName: 'API Token Permission';
    name: 'API Token Permission';
    pluralName: 'api-token-permissions';
    singularName: 'api-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminPermission extends Struct.CollectionTypeSchema {
  collectionName: 'admin_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'Permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    conditions: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::permission'> &
      Schema.Attribute.Private;
    properties: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<'manyToOne', 'admin::role'>;
    subject: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminRole extends Struct.CollectionTypeSchema {
  collectionName: 'admin_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'Role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::role'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<'oneToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<'manyToMany', 'admin::user'>;
  };
}

export interface AdminTransferToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_tokens';
  info: {
    description: '';
    displayName: 'Transfer Token';
    name: 'Transfer Token';
    pluralName: 'transfer-tokens';
    singularName: 'transfer-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferTokenPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    description: '';
    displayName: 'Transfer Token Permission';
    name: 'Transfer Token Permission';
    pluralName: 'transfer-token-permissions';
    singularName: 'transfer-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::transfer-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminUser extends Struct.CollectionTypeSchema {
  collectionName: 'admin_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    blocked: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    lastname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::user'> &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    registrationToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    roles: Schema.Attribute.Relation<'manyToMany', 'admin::role'> &
      Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String;
  };
}

export interface ApiArchiveBoxArchiveBox extends Struct.CollectionTypeSchema {
  collectionName: 'archive_boxes';
  info: {
    displayName: '\u0410\u0440\u0445\u0438\u0432\u043D\u044B\u0435 \u043A\u043E\u0440\u043E\u0431\u043A\u0438';
    pluralName: 'archive-boxes';
    singularName: 'archive-box';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Blocks;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::archive-box.archive-box'
    > &
      Schema.Attribute.Private;
    notes: Schema.Attribute.String;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    publishedAt: Schema.Attribute.DateTime;
    seal_snapshot: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'manyToMany', 'api::dream.dream'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiDreamCategoryDreamCategory
  extends Struct.CollectionTypeSchema {
  collectionName: 'dream_categories';
  info: {
    displayName: '\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u0441\u043D\u043E\u0432';
    pluralName: 'dream-categories';
    singularName: 'dream-category';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Blocks;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::dream-category.dream-category'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'oneToMany', 'api::dream.dream'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiDreamDream extends Struct.CollectionTypeSchema {
  collectionName: 'dreams';
  info: {
    displayName: '\u0421\u043D\u044B';
    pluralName: 'dreams';
    singularName: 'dream';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    arhivnye_korobkis: Schema.Attribute.Relation<
      'manyToMany',
      'api::archive-box.archive-box'
    >;
    body: Schema.Attribute.Blocks;
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    epohi_desyatiletiya: Schema.Attribute.Relation<'manyToOne', 'api::era.era'>;
    fakulteties: Schema.Attribute.Relation<
      'manyToMany',
      'api::faculty.faculty'
    >;
    fragmenty_video_audios: Schema.Attribute.Relation<
      'oneToMany',
      'api::fragment.fragment'
    >;
    generated_by: Schema.Attribute.Enumeration<
      [
        '\u0421\u043D\u043E\u0432\u0438\u0434\u0435\u0446',
        '\u0420\u0430\u0431\u043E\u0442\u043D\u0438\u043A \u0438\u043D\u0441\u0442\u0438\u0442\u0443\u0442\u0430',
        '\u0421\u0443\u0449\u043D\u043E\u0441\u0442\u044C',
        '\u041D\u0435\u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043E',
      ]
    >;
    images: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    istorii: Schema.Attribute.Relation<'manyToOne', 'api::story.story'>;
    kategorii_snov: Schema.Attribute.Relation<
      'manyToOne',
      'api::dream-category.dream-category'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::dream.dream'> &
      Schema.Attribute.Private;
    lokacziis: Schema.Attribute.Relation<
      'manyToMany',
      'api::location.location'
    >;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    personies: Schema.Attribute.Relation<'manyToMany', 'api::persony.persony'>;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    stolknoveniyas: Schema.Attribute.Relation<
      'manyToMany',
      'api::encounter.encounter'
    >;
    tags: Schema.Attribute.Relation<'manyToMany', 'api::tag.tag'>;
    tehnologii: Schema.Attribute.Relation<
      'manyToOne',
      'api::technology.technology'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiEncounterEncounter extends Struct.CollectionTypeSchema {
  collectionName: 'encounters';
  info: {
    displayName: '\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u044F';
    pluralName: 'encounters';
    singularName: 'encounter';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    coordinates: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    date: Schema.Attribute.Date & Schema.Attribute.DefaultTo<'1985-09-02'>;
    estatus: Schema.Attribute.Enumeration<
      [
        '\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E',
        '\u041D\u0435 \u0434\u043E\u043A\u0430\u0437\u0430\u043D\u043E',
        '\u0417\u0430\u0441\u0435\u043A\u0440\u0435\u0447\u0435\u043D\u043E',
        '\u0414\u0430\u043D\u043D\u044B\u0445 \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E',
      ]
    >;
    fakulteties: Schema.Attribute.Relation<
      'manyToMany',
      'api::faculty.faculty'
    >;
    glossarij_institutas: Schema.Attribute.Relation<
      'manyToMany',
      'api::lexicon.lexicon'
    >;
    hroniki_1840_2025: Schema.Attribute.Relation<
      'manyToOne',
      'api::event.event'
    >;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::encounter.encounter'
    > &
      Schema.Attribute.Private;
    lokaczii: Schema.Attribute.Relation<'manyToOne', 'api::location.location'>;
    media: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    oni: Schema.Attribute.Relation<'manyToOne', 'api::oni.oni'>;
    outcome: Schema.Attribute.String;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    publishedAt: Schema.Attribute.DateTime;
    report: Schema.Attribute.Blocks;
    residual_effects: Schema.Attribute.String;
    ritualies: Schema.Attribute.Relation<'manyToMany', 'api::ritual.ritual'>;
    severity: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 10;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<1>;
    snies: Schema.Attribute.Relation<'manyToMany', 'api::dream.dream'>;
    summary: Schema.Attribute.Text;
    tehnologiis: Schema.Attribute.Relation<
      'manyToMany',
      'api::technology.technology'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiEraEra extends Struct.CollectionTypeSchema {
  collectionName: 'eras';
  info: {
    displayName: '\u042D\u043F\u043E\u0445\u0438/\u0434\u0435\u0441\u044F\u0442\u0438\u043B\u0435\u0442\u0438\u044F';
    pluralName: 'eras';
    singularName: 'era';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    film_profile: Schema.Attribute.JSON;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'oneToMany',
      'api::event.event'
    >;
    istoriis: Schema.Attribute.Relation<'oneToMany', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::era.era'> &
      Schema.Attribute.Private;
    notes: Schema.Attribute.Text;
    onis: Schema.Attribute.Relation<'oneToMany', 'api::oni.oni'>;
    personies: Schema.Attribute.Relation<'oneToMany', 'api::persony.persony'>;
    predmeties: Schema.Attribute.Relation<'oneToMany', 'api::object.object'>;
    protokolies: Schema.Attribute.Relation<
      'oneToMany',
      'api::protocol.protocol'
    >;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'oneToMany', 'api::dream.dream'>;
    tehnologiis: Schema.Attribute.Relation<
      'oneToMany',
      'api::technology.technology'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    year_from: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 1500;
        },
        number
      >;
    year_to: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 1500;
        },
        number
      >;
  };
}

export interface ApiEventEvent extends Struct.CollectionTypeSchema {
  collectionName: 'events';
  info: {
    displayName: '\u0425\u0440\u043E\u043D\u0438\u043A\u0438 (1840\u20132025)';
    pluralName: 'events';
    singularName: 'event';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    date: Schema.Attribute.Date;
    description: Schema.Attribute.Blocks;
    epohi_desyatiletiya: Schema.Attribute.Relation<'manyToOne', 'api::era.era'>;
    era_hint: Schema.Attribute.String;
    fakulteties: Schema.Attribute.Relation<
      'manyToMany',
      'api::faculty.faculty'
    >;
    fragmenty_video_audios: Schema.Attribute.Relation<
      'manyToMany',
      'api::fragment.fragment'
    >;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::event.event'> &
      Schema.Attribute.Private;
    lokaczii: Schema.Attribute.Relation<'manyToOne', 'api::location.location'>;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    personies: Schema.Attribute.Relation<'manyToMany', 'api::persony.persony'>;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    protokolies: Schema.Attribute.Relation<
      'manyToMany',
      'api::protocol.protocol'
    >;
    publishedAt: Schema.Attribute.DateTime;
    severity: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 10;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<1>;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    stolknoveniyas: Schema.Attribute.Relation<
      'oneToMany',
      'api::encounter.encounter'
    >;
    tags: Schema.Attribute.Relation<'manyToMany', 'api::tag.tag'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiFacultyFaculty extends Struct.CollectionTypeSchema {
  collectionName: 'faculties';
  info: {
    displayName: '\u0424\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442\u044B';
    pluralName: 'faculties';
    singularName: 'faculty';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    crest: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    description: Schema.Attribute.Blocks;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'manyToMany',
      'api::event.event'
    >;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::faculty.faculty'
    > &
      Schema.Attribute.Private;
    lokacziis: Schema.Attribute.Relation<
      'manyToMany',
      'api::location.location'
    >;
    motto: Schema.Attribute.String;
    personies: Schema.Attribute.Relation<'manyToMany', 'api::persony.persony'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'manyToMany', 'api::dream.dream'>;
    stolknoveniyas: Schema.Attribute.Relation<
      'manyToMany',
      'api::encounter.encounter'
    >;
    students: Schema.Attribute.JSON;
    tags: Schema.Attribute.Relation<'manyToMany', 'api::tag.tag'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiFragmentFragment extends Struct.CollectionTypeSchema {
  collectionName: 'fragments';
  info: {
    displayName: '\u0424\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B (\u0432\u0438\u0434\u0435\u043E/\u0430\u0443\u0434\u0438\u043E)';
    pluralName: 'fragments';
    singularName: 'fragment';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    film_profile_override: Schema.Attribute.JSON;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'manyToMany',
      'api::event.event'
    >;
    istorii: Schema.Attribute.Relation<'manyToOne', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::fragment.fragment'
    > &
      Schema.Attribute.Private;
    lokaczii: Schema.Attribute.Relation<'manyToOne', 'api::location.location'>;
    media: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    notes: Schema.Attribute.Text;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    sny: Schema.Attribute.Relation<'manyToOne', 'api::dream.dream'>;
    tehnologii: Schema.Attribute.Relation<
      'manyToOne',
      'api::technology.technology'
    >;
    thumbnail: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    transcript: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiLexiconLexicon extends Struct.CollectionTypeSchema {
  collectionName: 'lexicons';
  info: {
    displayName: '\u0413\u043B\u043E\u0441\u0441\u0430\u0440\u0438\u0439 \u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442\u0430';
    pluralName: 'lexicons';
    singularName: 'lexicon';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    aliases: Schema.Attribute.JSON;
    category: Schema.Attribute.Enumeration<
      [
        '\u0410\u0431\u0431\u0440\u0435\u0432\u0438\u0430\u0442\u0443\u0440\u0430',
        '\u0420\u0438\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0439',
        '\u0422\u0435\u0445\u043D\u0438\u043A\u0430',
        '\u041A\u043E\u0434',
        '\u0424\u0435\u043D\u043E\u043C\u0435\u043D',
        '\u0421\u0443\u0449\u0435\u0441\u0442\u0432\u043E',
        '\u0414\u0440\u0443\u0433\u043E\u0435',
      ]
    > &
      Schema.Attribute.DefaultTo<'\u0414\u0440\u0443\u0433\u043E\u0435'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    definition: Schema.Attribute.Text;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::lexicon.lexicon'
    > &
      Schema.Attribute.Private;
    notes: Schema.Attribute.Text;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'term'>;
    stolknoveniyas: Schema.Attribute.Relation<
      'manyToMany',
      'api::encounter.encounter'
    >;
    tehnologiis: Schema.Attribute.Relation<
      'manyToMany',
      'api::technology.technology'
    >;
    term: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiLocationLocation extends Struct.CollectionTypeSchema {
  collectionName: 'locations';
  info: {
    displayName: '\u041B\u043E\u043A\u0430\u0446\u0438\u0438';
    pluralName: 'locations';
    singularName: 'location';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.RichText;
    fakulteties: Schema.Attribute.Relation<
      'manyToMany',
      'api::faculty.faculty'
    >;
    floor: Schema.Attribute.Integer;
    fragmenty_video_audios: Schema.Attribute.Relation<
      'oneToMany',
      'api::fragment.fragment'
    >;
    geometry: Schema.Attribute.JSON;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'oneToMany',
      'api::event.event'
    >;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    latitude: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::location.location'
    > &
      Schema.Attribute.Private;
    longitude: Schema.Attribute.String;
    map_ref: Schema.Attribute.String;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    personies: Schema.Attribute.Relation<'manyToMany', 'api::persony.persony'>;
    photos: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    protokolies: Schema.Attribute.Relation<
      'manyToMany',
      'api::protocol.protocol'
    >;
    publishedAt: Schema.Attribute.DateTime;
    risk_level: Schema.Attribute.Enumeration<
      [
        '\u043D\u0438\u0437\u043A\u0438\u0439',
        '\u0441\u0440\u0435\u0434\u043D\u0438\u0439',
        '\u0432\u044B\u0441\u043E\u043A\u0438\u0439',
        '\u044D\u043A\u0441\u0442\u0440\u0435\u043C\u0430\u043B\u044C\u043D\u044B\u0439',
      ]
    >;
    ritualies: Schema.Attribute.Relation<'manyToMany', 'api::ritual.ritual'>;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'manyToMany', 'api::dream.dream'>;
    stolknoveniyas: Schema.Attribute.Relation<
      'oneToMany',
      'api::encounter.encounter'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    type: Schema.Attribute.Enumeration<
      [
        '\u0438\u043D\u0441\u0442\u0438\u0442\u0443\u0442',
        '\u0437\u0434\u0430\u043D\u0438\u0435',
        '\u0441\u0435\u043A\u0442\u043E\u0440',
        '\u043A\u043E\u0440\u0438\u0434\u043E\u0440',
        '\u043A\u043E\u043C\u043D\u0430\u0442\u0430',
        '\u0433\u043E\u0440\u043E\u0434',
        '\u0441\u043E\u043D',
        '\u0432\u043D\u0435 \u0438\u043D\u0441\u0442\u0438\u0442\u0443\u0442\u0430',
        '\u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430',
      ]
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiObjectCategoryObjectCategory
  extends Struct.CollectionTypeSchema {
  collectionName: 'object_categories';
  info: {
    displayName: '\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u043E\u0432';
    pluralName: 'object-categories';
    singularName: 'object-category';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::object-category.object-category'
    > &
      Schema.Attribute.Private;
    predmeties: Schema.Attribute.Relation<'oneToMany', 'api::object.object'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiObjectObject extends Struct.CollectionTypeSchema {
  collectionName: 'objects';
  info: {
    displayName: '\u041F\u0440\u0435\u0434\u043C\u0435\u0442\u044B';
    pluralName: 'objects';
    singularName: 'object';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    arhivnye_korobkis: Schema.Attribute.Relation<
      'manyToMany',
      'api::archive-box.archive-box'
    >;
    code: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.RichText;
    dimensions: Schema.Attribute.JSON;
    epohi_desyatiletiya: Schema.Attribute.Relation<'manyToOne', 'api::era.era'>;
    found_at_date: Schema.Attribute.Date &
      Schema.Attribute.DefaultTo<'1845-09-02'>;
    gallery: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'manyToMany',
      'api::event.event'
    >;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    kategorii_predmetov: Schema.Attribute.Relation<
      'manyToOne',
      'api::object-category.object-category'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::object.object'
    > &
      Schema.Attribute.Private;
    lokacziis: Schema.Attribute.Relation<
      'manyToMany',
      'api::location.location'
    >;
    material: Schema.Attribute.String;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    origin_notes: Schema.Attribute.RichText;
    ostatus: Schema.Attribute.Enumeration<
      [
        '\u0412 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0438',
        '\u041D\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u0443\u0435\u0442',
        '\u0417\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u043D',
        '\u0423\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D',
        '\u0423\u0442\u0435\u0440\u044F\u043D',
      ]
    >;
    protokolies: Schema.Attribute.Relation<
      'manyToMany',
      'api::protocol.protocol'
    >;
    publishedAt: Schema.Attribute.DateTime;
    risk_level: Schema.Attribute.Enumeration<
      [
        '\u043D\u0438\u0437\u043A\u0438\u0439',
        '\u0441\u0440\u0435\u0434\u043D\u0438\u0439',
        '\u0432\u044B\u0441\u043E\u043A\u0438\u0439',
        '\u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u043D\u044B\u0439',
      ]
    >;
    ritualies: Schema.Attribute.Relation<'manyToMany', 'api::ritual.ritual'>;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'manyToMany', 'api::dream.dream'>;
    stolknoveniyas: Schema.Attribute.Relation<
      'manyToMany',
      'api::encounter.encounter'
    >;
    tags: Schema.Attribute.Relation<'manyToMany', 'api::tag.tag'>;
    tehnologiis: Schema.Attribute.Relation<
      'manyToMany',
      'api::technology.technology'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    weight: Schema.Attribute.Integer;
  };
}

export interface ApiOniOni extends Struct.CollectionTypeSchema {
  collectionName: 'onis';
  info: {
    displayName: '\u041E\u043D\u0438';
    pluralName: 'onis';
    singularName: 'oni';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    affinity: Schema.Attribute.Enumeration<
      [
        '\u0422\u0443\u043C\u0430\u043D',
        '\u0421\u043C\u043E\u0433',
        '\u0421\u044B\u0440\u043E\u0441\u0442\u044C',
        '\u0418\u043D\u0435\u0439\u043D\u044B\u0439 \u0445\u043E\u043B\u043E\u0434',
        '\u0417\u0430\u0441\u0442\u0430\u0440\u0435\u043B\u044B\u0439 \u0432\u043E\u0437\u0434\u0443\u0445',
        '\u0421\u043A\u0432\u043E\u0437\u043D\u044F\u043A',
        '\u041F\u044B\u043B\u044C\u043D\u0430\u044F \u0432\u0437\u0432\u0435\u0441\u044C',
        '\u041F\u043E\u043B\u043D\u0430\u044F \u0442\u0435\u043C\u043D\u043E\u0442\u0430',
        '\u041C\u0435\u0440\u0446\u0430\u043D\u0438\u0435 \u043B\u0430\u043C\u043F\u044B',
        '\u041A\u043E\u043D\u0442\u0440\u043E\u0432\u044B\u0439 \u0441\u0432\u0435\u0442',
        '\u0423\u043B\u044C\u0442\u0440\u0430\u0444\u0438\u043E\u043B\u0435\u0442',
        '\u041D\u0430\u0442\u0440\u0438\u0435\u0432\u044B\u0439 \u0441\u0432\u0435\u0442',
        '\u041B\u0443\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442',
        '\u0421\u0443\u043C\u0435\u0440\u043A\u0438',
        '\u0421\u0442\u0440\u043E\u0431',
        '\u0421\u0438\u043B\u0443\u044D\u0442\u044B',
        '\u0413\u043D\u0435\u0442\u0443\u0449\u0430\u044F \u0442\u0438\u0448\u0438\u043D\u0430',
        '\u041D\u0438\u0437\u043A\u0438\u0439 \u0433\u0443\u043B',
        '\u0417\u0432\u043E\u043D \u0432 \u0443\u0448\u0430\u0445',
        '\u0428\u0451\u043F\u043E\u0442\u044B \u0437\u0430 \u0441\u0442\u0435\u043D\u043E\u0439',
        '\u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0440\u0435\u0447\u044C',
        '\u041C\u0435\u0442\u0440\u043E\u043D\u043E\u043C',
        '\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0445\u043E\u0440',
        '\u0420\u0430\u0434\u0438\u043E\u0448\u0443\u043C',
        '\u0423\u0437\u043A\u0438\u0439 \u043A\u043E\u0440\u0438\u0434\u043E\u0440',
        '\u041B\u0435\u0441\u0442\u043D\u0438\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442',
        '\u041F\u043E\u0440\u043E\u0433',
        '\u041B\u0438\u0444\u0442\u043E\u0432\u0430\u044F \u0448\u0430\u0445\u0442\u0430',
        '\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u0442\u043E\u043D\u043D\u0435\u043B\u044C',
        '\u041F\u0443\u0441\u0442\u0430\u044F \u043F\u0430\u043B\u0430\u0442\u0430',
        '\u041A\u043E\u0442\u0435\u043B\u044C\u043D\u0430\u044F',
        '\u0422-\u043E\u0431\u0440\u0430\u0437\u043D\u0430\u044F \u0440\u0430\u0437\u0432\u0438\u043B\u043A\u0430',
        '\u041F\u043E\u0434\u0442\u0451\u043A\u0438 \u0442\u0440\u0443\u0431',
        '\u0421\u0442\u043E\u0447\u043D\u044B\u0435 \u0440\u0435\u0448\u0451\u0442\u043A\u0438',
        '\u0417\u0430\u0441\u0442\u043E\u0439\u043D\u0430\u044F \u043B\u0443\u0436\u0430',
        '\u041A\u043E\u043D\u0434\u0435\u043D\u0441\u0430\u0442 \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435',
        '\u0414\u043E\u0436\u0434\u044C \u0432 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0438',
        '\u0417\u0430\u043F\u043E\u0442\u0435\u0432\u0448\u0435\u0435 \u0437\u0435\u0440\u043A\u0430\u043B\u043E',
        '\u0411\u0435\u0440\u0435\u0433 \u0440\u0435\u043A\u0438',
        '\u0421\u044B\u0440\u0430\u044F \u043F\u0440\u0430\u0447\u0435\u0447\u043D\u0430\u044F',
        '\u0422\u0440\u0435\u0441\u043D\u0443\u0432\u0448\u0435\u0435 \u0441\u0442\u0435\u043A\u043B\u043E',
        '\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430',
        '\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u043F\u044B\u043B\u044C',
        '\u0426\u0432\u0435\u0442\u0435\u043D\u0438\u0435 \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u044B',
        '\u0426\u0435\u043F\u0438',
        '\u0413\u043D\u0435\u0437\u0434\u043E \u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432',
        '\u0420\u0435\u0448\u0451\u0442\u0447\u0430\u0442\u043E\u0435 \u043E\u043A\u043D\u043E',
        '\u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u044B\u0435 \u0440\u0430\u0437\u0432\u043E\u0434\u044B',
        '\u0421\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u043A\u0438\u043D\u0435\u0441\u043A\u043E\u043F\u0430',
        '\u0421\u043D\u0435\u0433 \u0442\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440\u0430',
        '\u0418\u0441\u043A\u0440\u043E\u0432\u043E\u0439 \u0440\u0430\u0437\u0440\u044F\u0434',
        '\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u043E\u043B\u0435',
        '\u041E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u044F',
        '\u0429\u0451\u043B\u043A\u0430\u043D\u044C\u0435 \u0440\u0435\u043B\u0435',
        '\u041C\u0438\u0433\u0430\u044E\u0449\u0438\u0439 \u043C\u0430\u044F\u043A',
        '\u0413\u0443\u043B \u0442\u0440\u0430\u043D\u0441\u0444\u043E\u0440\u043C\u0430\u0442\u043E\u0440\u0430',
        '\u0421\u043E\u043B\u043D\u0446\u0435\u0441\u0442\u043E\u044F\u043D\u0438\u0435',
        '\u041F\u0435\u0440\u0435\u0441\u043C\u0435\u043D\u043A\u0430',
        '\u041A\u043E\u043C\u0435\u043D\u0434\u0430\u043D\u0442\u0441\u043A\u0438\u0439 \u0447\u0430\u0441',
        '\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0437\u0432\u043E\u043D',
        '\u041E\u0442\u043E\u0440\u0432\u0430\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044F',
        '\u041F\u043B\u0435\u0441\u043D\u0435\u0432\u043E\u0439 \u0446\u0432\u0435\u0442',
        '\u041C\u043E\u043B\u044C',
        '\u041A\u043E\u043C\u044C\u044F \u0432\u043E\u043B\u043E\u0441',
        '\u042F\u0449\u0438\u043A \u0441 \u0437\u0443\u0431\u0430\u043C\u0438',
        '\u041B\u0430\u0442\u0435\u043A\u0441\u043D\u044B\u0435 \u043F\u0435\u0440\u0447\u0430\u0442\u043A\u0438',
        '\u0411\u0430\u043D\u043A\u0438 \u0441 \u043E\u0431\u0440\u0430\u0437\u0446\u0430\u043C\u0438',
        '\u041C\u0430\u0440\u043B\u044F \u0441 \u043F\u044F\u0442\u043D\u0430\u043C\u0438',
        '\u041C\u043E\u043A\u0440\u0430\u044F \u0442\u043A\u0430\u043D\u044C',
        '\u041F\u0443\u0441\u0442\u044B\u0435 \u043A\u0440\u043E\u0432\u0430\u0442\u0438',
        '\u0414\u0435\u0442\u0441\u043A\u0438\u0435 \u0438\u0433\u0440\u0443\u0448\u043A\u0438',
        '\u0428\u043A\u043E\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u0440\u0438\u0434\u043E\u0440',
        '\u0417\u0430\u0431\u0440\u043E\u0448\u0435\u043D\u043D\u0430\u044F \u043F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430',
        '\u0417\u0430\u043B \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F',
        '\u041F\u0443\u0441\u0442\u0430\u044F \u043E\u0447\u0435\u0440\u0435\u0434\u044C',
        '\u0417\u0430\u043F\u0430\u0445 \u0448\u043A\u0430\u0444\u0430',
        '\u0422\u0440\u0438 \u0442\u0438\u0445\u0438\u0445 \u0441\u0442\u0443\u043A\u0430',
      ]
    >;
    arhivnye_korobkis: Schema.Attribute.Relation<
      'manyToMany',
      'api::archive-box.archive-box'
    >;
    class: Schema.Attribute.Enumeration<
      [
        '\u042D\u0445\u043E-\u0444\u043E\u0440\u043C\u044B',
        '\u041F\u043E\u0440\u043E\u0433\u043E\u0432\u044B\u0435',
        '\u041F\u0443\u0441\u0442\u043E\u0442\u043D\u044B\u0435',
        '\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0438\u043A\u0438',
        '\u0420\u043E\u0435\u0432\u044B\u0435',
        '\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u0438',
        '\u0421\u0440\u0430\u0449\u0451\u043D\u043D\u044B\u0435',
        '\u0422\u0435\u043D\u0435\u0432\u044B\u0435',
        '\u0412\u043E\u0434\u043D\u044B\u0435',
        '\u0421\u0442\u0435\u043A\u043E\u043B\u044C\u043D\u044B\u0435',
        '\u0416\u0435\u043B\u0435\u0437\u043D\u044B\u0435',
        '\u0421\u0448\u0438\u0432\u0430\u043B\u044C\u0449\u0438\u043A\u0438',
        '\u041F\u0430\u043B\u0438\u043C\u043F\u0441\u0435\u0441\u0442\u044B',
        '\u0421\u0442\u043E\u0440\u043E\u0436\u0430',
        '\u0421\u0438\u043C\u0443\u043B\u044F\u043A\u0440\u044B',
        '\u0412\u043E\u0437\u0432\u0440\u0430\u0442\u043D\u0438\u043A\u0438',
        '\u0413\u0443\u043B\u0435\u0432\u044B\u0435',
        '\u0421\u0447\u0451\u0442\u0447\u0438\u043A\u0438',
      ]
    >;
    code: Schema.Attribute.String;
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.RichText;
    epohi_desyatiletiya: Schema.Attribute.Relation<'manyToOne', 'api::era.era'>;
    fragmenty_video_audios: Schema.Attribute.Relation<
      'manyToMany',
      'api::fragment.fragment'
    >;
    gallery: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'manyToMany',
      'api::event.event'
    >;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::oni.oni'> &
      Schema.Attribute.Private;
    lokacziis: Schema.Attribute.Relation<
      'manyToMany',
      'api::location.location'
    >;
    notes: Schema.Attribute.Text;
    personies: Schema.Attribute.Relation<'manyToMany', 'api::persony.persony'>;
    phenomena: Schema.Attribute.JSON;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    protokolies: Schema.Attribute.Relation<
      'oneToMany',
      'api::protocol.protocol'
    >;
    publishedAt: Schema.Attribute.DateTime;
    ritualies: Schema.Attribute.Relation<'manyToMany', 'api::ritual.ritual'>;
    signs: Schema.Attribute.JSON;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'manyToMany', 'api::dream.dream'>;
    soundscape: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    stolknoveniyas: Schema.Attribute.Relation<
      'oneToMany',
      'api::encounter.encounter'
    >;
    tags: Schema.Attribute.Relation<'manyToMany', 'api::tag.tag'>;
    threat_level: Schema.Attribute.Enumeration<['I', 'II', 'III', 'IV', 'V']>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    weaknesses: Schema.Attribute.JSON;
  };
}

export interface ApiPersonyPersony extends Struct.CollectionTypeSchema {
  collectionName: 'personies';
  info: {
    displayName: '\u041F\u0435\u0440\u0441\u043E\u043D\u044B';
    pluralName: 'personies';
    singularName: 'persony';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    bio: Schema.Attribute.RichText;
    birth_year: Schema.Attribute.Date;
    code: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    death_year: Schema.Attribute.Date;
    epohi_desyatiletiya: Schema.Attribute.Relation<'manyToOne', 'api::era.era'>;
    fakulteties: Schema.Attribute.Relation<
      'manyToMany',
      'api::faculty.faculty'
    >;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'manyToMany',
      'api::event.event'
    >;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::persony.persony'
    > &
      Schema.Attribute.Private;
    lokacziis: Schema.Attribute.Relation<
      'manyToMany',
      'api::location.location'
    >;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    notes: Schema.Attribute.String;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    portrait: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    protokolies: Schema.Attribute.Relation<
      'manyToMany',
      'api::protocol.protocol'
    >;
    publishedAt: Schema.Attribute.DateTime;
    quotes: Schema.Attribute.Text;
    role: Schema.Attribute.String;
    slug: Schema.Attribute.UID<'name'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'manyToMany', 'api::dream.dream'>;
    tags: Schema.Attribute.Relation<'manyToMany', 'api::tag.tag'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiProtocolProtocol extends Struct.CollectionTypeSchema {
  collectionName: 'protocols';
  info: {
    displayName: '\u041F\u0440\u043E\u0442\u043E\u043A\u043E\u043B\u044B';
    pluralName: 'protocols';
    singularName: 'protocol';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    applicable_classes: Schema.Attribute.JSON;
    code: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    epohi_desyatiletiya: Schema.Attribute.Relation<'manyToOne', 'api::era.era'>;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'manyToMany',
      'api::event.event'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::protocol.protocol'
    > &
      Schema.Attribute.Private;
    lokacziis: Schema.Attribute.Relation<
      'manyToMany',
      'api::location.location'
    >;
    notes: Schema.Attribute.Text;
    oni: Schema.Attribute.Relation<'manyToOne', 'api::oni.oni'>;
    personies: Schema.Attribute.Relation<'manyToMany', 'api::persony.persony'>;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    publishedAt: Schema.Attribute.DateTime;
    purpose: Schema.Attribute.Enumeration<
      [
        '\u0441\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u043D\u0438\u0435',
        '\u0443\u043C\u0438\u0440\u043E\u0442\u0432\u043E\u0440\u0435\u043D\u0438\u0435',
        '\u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435',
        '\u0437\u0430\u043F\u0440\u0435\u0442',
      ]
    >;
    risk: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      >;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    steps: Schema.Attribute.JSON;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    tools_needed: Schema.Attribute.JSON;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiRitualRitual extends Struct.CollectionTypeSchema {
  collectionName: 'rituals';
  info: {
    displayName: '\u0420\u0438\u0442\u0443\u0430\u043B\u044B';
    pluralName: 'rituals';
    singularName: 'ritual';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    duration: Schema.Attribute.Integer;
    ingredients: Schema.Attribute.JSON;
    instructions: Schema.Attribute.RichText;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::ritual.ritual'
    > &
      Schema.Attribute.Private;
    lokacziis: Schema.Attribute.Relation<
      'manyToMany',
      'api::location.location'
    >;
    notes: Schema.Attribute.Text;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    publishedAt: Schema.Attribute.DateTime;
    risk: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      >;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    stolknoveniyas: Schema.Attribute.Relation<
      'manyToMany',
      'api::encounter.encounter'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiStoryStory extends Struct.CollectionTypeSchema {
  collectionName: 'stories';
  info: {
    displayName: '\u0418\u0441\u0442\u043E\u0440\u0438\u0438';
    pluralName: 'stories';
    singularName: 'story';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    arhivnye_korobkis: Schema.Attribute.Relation<
      'manyToMany',
      'api::archive-box.archive-box'
    >;
    code: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    epohi_desyatiletiya: Schema.Attribute.Relation<'manyToOne', 'api::era.era'>;
    fakulteties: Schema.Attribute.Relation<
      'manyToMany',
      'api::faculty.faculty'
    >;
    fragmenty_video_audios: Schema.Attribute.Relation<
      'oneToMany',
      'api::fragment.fragment'
    >;
    glossarij_institutas: Schema.Attribute.Relation<
      'manyToMany',
      'api::lexicon.lexicon'
    >;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'manyToMany',
      'api::event.event'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::story.story'> &
      Schema.Attribute.Private;
    lokacziis: Schema.Attribute.Relation<
      'manyToMany',
      'api::location.location'
    >;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    personies: Schema.Attribute.Relation<'manyToMany', 'api::persony.persony'>;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'oneToMany', 'api::dream.dream'>;
    stolknoveniyas: Schema.Attribute.Relation<
      'manyToMany',
      'api::encounter.encounter'
    >;
    tags: Schema.Attribute.Relation<'manyToMany', 'api::tag.tag'>;
    tehnologiis: Schema.Attribute.Relation<
      'manyToMany',
      'api::technology.technology'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiTagTag extends Struct.CollectionTypeSchema {
  collectionName: 'tags';
  info: {
    displayName: 'tag';
    pluralName: 'tags';
    singularName: 'tag';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    color: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    fakulteties: Schema.Attribute.Relation<
      'manyToMany',
      'api::faculty.faculty'
    >;
    hroniki_1840_2025s: Schema.Attribute.Relation<
      'manyToMany',
      'api::event.event'
    >;
    is_featured: Schema.Attribute.Boolean;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::tag.tag'> &
      Schema.Attribute.Private;
    onis: Schema.Attribute.Relation<'manyToMany', 'api::oni.oni'>;
    personies: Schema.Attribute.Relation<'manyToMany', 'api::persony.persony'>;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'manyToMany', 'api::dream.dream'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    weight: Schema.Attribute.Integer;
  };
}

export interface ApiTechnologyCategoryTechnologyCategory
  extends Struct.CollectionTypeSchema {
  collectionName: 'technology_categories';
  info: {
    displayName: '\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439';
    pluralName: 'technology-categories';
    singularName: 'technology-category';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::technology-category.technology-category'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    tehnologiis: Schema.Attribute.Relation<
      'oneToMany',
      'api::technology.technology'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiTechnologyTechnology extends Struct.CollectionTypeSchema {
  collectionName: 'technologies';
  info: {
    displayName: '\u0422\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0438';
    pluralName: 'technologies';
    singularName: 'technology';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    code: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    epohi_desyatiletiya: Schema.Attribute.Relation<'manyToOne', 'api::era.era'>;
    fragmenty_video_audios: Schema.Attribute.Relation<
      'oneToMany',
      'api::fragment.fragment'
    >;
    gallery: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    glossarij_institutas: Schema.Attribute.Relation<
      'manyToMany',
      'api::lexicon.lexicon'
    >;
    istoriis: Schema.Attribute.Relation<'manyToMany', 'api::story.story'>;
    kategorii_tehnologij: Schema.Attribute.Relation<
      'manyToOne',
      'api::technology-category.technology-category'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::technology.technology'
    > &
      Schema.Attribute.Private;
    notes: Schema.Attribute.Text;
    predmeties: Schema.Attribute.Relation<'manyToMany', 'api::object.object'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    snies: Schema.Attribute.Relation<'oneToMany', 'api::dream.dream'>;
    specs: Schema.Attribute.Component<'tech.technology-specs', false>;
    stolknoveniyas: Schema.Attribute.Relation<
      'manyToMany',
      'api::encounter.encounter'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    year_from: Schema.Attribute.Integer;
    year_to: Schema.Attribute.Integer;
  };
}

export interface PluginContentReleasesRelease
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_releases';
  info: {
    displayName: 'Release';
    pluralName: 'releases';
    singularName: 'release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    actions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    releasedAt: Schema.Attribute.DateTime;
    scheduledAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'empty']
    > &
      Schema.Attribute.Required;
    timezone: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_release_actions';
  info: {
    displayName: 'Release Action';
    pluralName: 'release-actions';
    singularName: 'release-action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentType: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    entryDocumentId: Schema.Attribute.String;
    isEntryValid: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    release: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::content-releases.release'
    >;
    type: Schema.Attribute.Enumeration<['publish', 'unpublish']> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginI18NLocale extends Struct.CollectionTypeSchema {
  collectionName: 'i18n_locale';
  info: {
    collectionName: 'locales';
    description: '';
    displayName: 'Locale';
    pluralName: 'locales';
    singularName: 'locale';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::i18n.locale'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflow
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows';
  info: {
    description: '';
    displayName: 'Workflow';
    name: 'Workflow';
    pluralName: 'workflows';
    singularName: 'workflow';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentTypes: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'[]'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    stageRequiredToPublish: Schema.Attribute.Relation<
      'oneToOne',
      'plugin::review-workflows.workflow-stage'
    >;
    stages: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflowStage
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows_stages';
  info: {
    description: '';
    displayName: 'Stages';
    name: 'Workflow Stage';
    pluralName: 'workflow-stages';
    singularName: 'workflow-stage';
  };
  options: {
    draftAndPublish: false;
    version: '1.1.0';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#4945FF'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    permissions: Schema.Attribute.Relation<'manyToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    workflow: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::review-workflows.workflow'
    >;
  };
}

export interface PluginUploadFile extends Struct.CollectionTypeSchema {
  collectionName: 'files';
  info: {
    description: '';
    displayName: 'File';
    pluralName: 'files';
    singularName: 'file';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Schema.Attribute.String;
    caption: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ext: Schema.Attribute.String;
    folder: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'> &
      Schema.Attribute.Private;
    folderPath: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    formats: Schema.Attribute.JSON;
    hash: Schema.Attribute.String & Schema.Attribute.Required;
    height: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.file'
    > &
      Schema.Attribute.Private;
    mime: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    previewUrl: Schema.Attribute.String;
    provider: Schema.Attribute.String & Schema.Attribute.Required;
    provider_metadata: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    related: Schema.Attribute.Relation<'morphToMany'>;
    size: Schema.Attribute.Decimal & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String & Schema.Attribute.Required;
    width: Schema.Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Struct.CollectionTypeSchema {
  collectionName: 'upload_folders';
  info: {
    displayName: 'Folder';
    pluralName: 'folders';
    singularName: 'folder';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    children: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.folder'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    files: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.file'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.folder'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    parent: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'>;
    path: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    pathId: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.role'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    >;
  };
}

export interface PluginUsersPermissionsUser
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'user';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
    timestamps: true;
  };
  attributes: {
    blocked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    confirmationToken: Schema.Attribute.String & Schema.Attribute.Private;
    confirmed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    > &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ContentTypeSchemas {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::archive-box.archive-box': ApiArchiveBoxArchiveBox;
      'api::dream-category.dream-category': ApiDreamCategoryDreamCategory;
      'api::dream.dream': ApiDreamDream;
      'api::encounter.encounter': ApiEncounterEncounter;
      'api::era.era': ApiEraEra;
      'api::event.event': ApiEventEvent;
      'api::faculty.faculty': ApiFacultyFaculty;
      'api::fragment.fragment': ApiFragmentFragment;
      'api::lexicon.lexicon': ApiLexiconLexicon;
      'api::location.location': ApiLocationLocation;
      'api::object-category.object-category': ApiObjectCategoryObjectCategory;
      'api::object.object': ApiObjectObject;
      'api::oni.oni': ApiOniOni;
      'api::persony.persony': ApiPersonyPersony;
      'api::protocol.protocol': ApiProtocolProtocol;
      'api::ritual.ritual': ApiRitualRitual;
      'api::story.story': ApiStoryStory;
      'api::tag.tag': ApiTagTag;
      'api::technology-category.technology-category': ApiTechnologyCategoryTechnologyCategory;
      'api::technology.technology': ApiTechnologyTechnology;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
      'plugin::review-workflows.workflow': PluginReviewWorkflowsWorkflow;
      'plugin::review-workflows.workflow-stage': PluginReviewWorkflowsWorkflowStage;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
    }
  }
}
