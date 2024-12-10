import { Knex } from 'knex';

const tableName = 'model_fields';
export async function up(knex: Knex): Promise<void> {
  const schemaName = knex.userParams.schema;

  return knex.schema.withSchema(schemaName).raw(`
        ALTER TABLE ${schemaName}.${tableName}
        DROP CONSTRAINT ${tableName}_physical_name_unique 
        CASCADE
      `);
}

export async function down(knex: Knex): Promise<void> {
  const schemaName = knex.userParams.schema;

  return knex.schema.withSchema(schemaName).alterTable(tableName, (table) => {
    table.unique('physical_name');
  });
}
