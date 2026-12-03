import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePeopleTable1796299048069 implements MigrationInterface {
    name = 'CreatePeopleTable1796299048069'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "people" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "height" integer, "mass" double precision, "hair_color" character varying NOT NULL, "skin_color" character varying NOT NULL, "eye_color" character varying NOT NULL, "birth_year" character varying NOT NULL, "gender" character varying NOT NULL, "homeworld" character varying NOT NULL, "films" jsonb NOT NULL DEFAULT '[]', "species" jsonb NOT NULL DEFAULT '[]', "vehicles" jsonb NOT NULL DEFAULT '[]', "starships" jsonb NOT NULL DEFAULT '[]', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "edited_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_aa866e71353ee94c6cc51059c5b" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "people"`);
    }

}
