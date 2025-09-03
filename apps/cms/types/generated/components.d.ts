import type { Schema, Struct } from '@strapi/strapi';

export interface TechTechnologySpecs extends Struct.ComponentSchema {
  collectionName: 'components_tech_technology_specs';
  info: {
    displayName: 'technology.specs';
    icon: 'cog';
  };
  attributes: {};
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'tech.technology-specs': TechTechnologySpecs;
    }
  }
}
