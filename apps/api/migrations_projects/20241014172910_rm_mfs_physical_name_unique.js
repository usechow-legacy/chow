const tableName = 'model_fields';
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async (knex) => {
  const schemaName = knex.userParams.schema;
  return knex.schema.withSchema(schemaName).raw(`
        ALTER TABLE ${schemaName}.${tableName}
        DROP CONSTRAINT ${tableName}_physical_name_unique 
        CASCADE
      `);
};

exports.down = async (knex) => {
  const schemaName = knex.userParams.schema;
  return knex.schema.withSchema(schemaName).alterTable(tableName, (table) => {
    table.unique('physical_name');
  });
};
