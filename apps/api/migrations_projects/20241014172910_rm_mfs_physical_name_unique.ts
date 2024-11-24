import { Knex } from 'knex';

const tableName = 'model_fields';

export default (schemaName: string) => ({
  async up(knex: Knex): Promise<void> {
      return knex.schema
      .withSchema(schemaName)
      .raw(`
        ALTER TABLE ${schemaName}.${tableName}
        DROP CONSTRAINT ${tableName}_physical_name_unique 
        CASCADE
      `); 
    },
    async down(knex: Knex): Promise<void> {
      return knex.schema
      .withSchema(schemaName)
      .alterTable(tableName, (table) => {
        table.unique('physical_name');
      });
    }
  });
