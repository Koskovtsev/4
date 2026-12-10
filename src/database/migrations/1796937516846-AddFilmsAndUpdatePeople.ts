import { MigrationInterface, QueryRunner } from "typeorm";

export class AddFilmsAndUpdatePeople1796937516846 implements MigrationInterface {
    name = 'AddFilmsAndUpdatePeople1796937516846'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "films" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "episode_id" integer NOT NULL, "opening_crawl" text NOT NULL, "director" character varying NOT NULL, "producer" character varying NOT NULL, "release_date" date NOT NULL, "planets" jsonb NOT NULL DEFAULT '[]', "starships" jsonb NOT NULL DEFAULT '[]', "vehicles" jsonb NOT NULL DEFAULT '[]', "species" jsonb NOT NULL DEFAULT '[]', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "edited_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_697487ada088902377482c970d1" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "film_people" ("filmsId" integer NOT NULL, "peopleId" integer NOT NULL, CONSTRAINT "PK_f4e6c0f9151c7990270cedaffa5" PRIMARY KEY ("filmsId", "peopleId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_c58cd3051cbe98297fb08c3a12" ON "film_people"  ("filmsId") `);
        await queryRunner.query(`CREATE INDEX "IDX_c8bdcd9ae675a539bdc222c617" ON "film_people"  ("peopleId") `);
        await queryRunner.query(`ALTER TABLE "people" DROP COLUMN "films"`);
        await queryRunner.query(`ALTER TABLE "people" DROP COLUMN "homeworld"`);
        await queryRunner.query(`ALTER TABLE "people" ADD "homeworld" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "film_people" ADD CONSTRAINT "FK_c58cd3051cbe98297fb08c3a12a" FOREIGN KEY ("filmsId") REFERENCES "films"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "film_people" ADD CONSTRAINT "FK_c8bdcd9ae675a539bdc222c6173" FOREIGN KEY ("peopleId") REFERENCES "people"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "film_people" DROP CONSTRAINT "FK_c8bdcd9ae675a539bdc222c6173"`);
        await queryRunner.query(`ALTER TABLE "film_people" DROP CONSTRAINT "FK_c58cd3051cbe98297fb08c3a12a"`);
        await queryRunner.query(`ALTER TABLE "people" DROP COLUMN "homeworld"`);
        await queryRunner.query(`ALTER TABLE "people" ADD "homeworld" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "people" ADD "films" jsonb NOT NULL DEFAULT '[]'`);
        await queryRunner.query(`DROP INDEX "public"."IDX_c8bdcd9ae675a539bdc222c617"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_c58cd3051cbe98297fb08c3a12"`);
        await queryRunner.query(`DROP TABLE "film_people"`);
        await queryRunner.query(`DROP TABLE "films"`);
    }

}
