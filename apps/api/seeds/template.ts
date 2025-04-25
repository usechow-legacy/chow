import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    const schemaName = knex.userParams.schema;

    // Deletes ALL existing entries
    await knex.withSchema(schemaName).table("table_name").del();

    // Inserts seed entries
    await knex.withSchema(schemaName).table("table_name").insert([
        { id: 1, colName: "rowValue1" },
        { id: 2, colName: "rowValue2" },
        { id: 3, colName: "rowValue3" }
    ]);
};
