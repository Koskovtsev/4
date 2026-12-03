import 'dotenv/config';
import { DataSource, type DataSourceOptions } from 'typeorm';

const source = (): DataSourceOptions => {
  const url = process.env.DB_URL;
  if (url) {
    return {
      type: 'postgres' as const,
      url,
      ssl: { rejectUnauthorized: false },
      entities: ['dist/**/*.entity.js'],
      migrations: ['dist/database/migrations/*.js'],
      synchronize: false,
    };
  }
  return {
    type: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USERNAME ?? 'postgres',
    password: process.env.DB_PASSWORD ?? 'postgres',
    database: process.env.DB_NAME ?? 'swapi_db',
    entities: ['dist/**/*.entity.js'],
    migrations: ['dist/database/migrations/*.js'],
    ssl: { rejectUnauthorized: false },
    synchronize: false,
  };
};

export const AppDataSource = new DataSource(source());
