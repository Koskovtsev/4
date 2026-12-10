import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
} from 'class-validator';
import { IsIdArray } from '../../../common/decorators/is-id-array.decorator.js';

export class CreateFilmDto {
  @ApiProperty({
    description: `Назва фільму`,
    type: String,
    example: `Return of the Jedi`,
  })
  @IsNotEmpty({ message: 'Назва фільму обов’язкова' })
  @IsString()
  title: string;

  @ApiProperty({
    description: `Номер епізоду`,
    type: Number,
    nullable: false,
    example: 5,
  })
  @IsNotEmpty({ message: 'Номер епізоду обов’язковий' })
  @IsInt({ message: 'Номер епізоду має бути цілим числом' })
  @IsPositive({ message: 'Номер епізоду має бути додатним числом' })
  episode_id: number;

  @ApiProperty({
    description: `Вступний тітр`,
    type: String,
    example: `A long time ago in a galaxy far, far away...`,
  })
  @IsNotEmpty({ message: 'Вступний тітр обов’язковий' })
  @IsString()
  opening_crawl: string;

  @ApiProperty({
    description: `Режисер`,
    type: String,
    example: `Richard Marquand`,
  })
  @IsNotEmpty({ message: 'Режисер обов’язковий' })
  @IsString()
  director: string;

  @ApiProperty({
    description: `Продюсер`,
    example: `Howard G. Kazanjian, George Lucas, Rick McCallum`,
    type: String,
  })
  @IsNotEmpty({ message: 'Продюсер обов’язковий' })
  @IsString()
  producer: string;

  @ApiProperty({
    description: `Дата виходу фільму у форматі ISO 8601 (YYYY-MM-DD)`,
    type: String,
    format: 'date',
    example: `1983-05-25`,
  })
  @IsNotEmpty({ message: 'Дата релізу обов’язкова' })
  @IsDateString(
    { strict: true },
    { message: 'Дата має бути у форматі YYYY-MM-DD' },
  )
  release_date: string;

  @ApiPropertyOptional({
    description: `Персонажі які присутні в фільмі`,
    type: [Number],
    example: [2],
  })
  @IsIdArray('characters')
  characters?: number[];

  @ApiPropertyOptional({
    description: `Планети які присутні в фільмі`,
    type: [Number],
    example: [1],
  })
  @IsIdArray('planets')
  planets?: number[];

  @ApiPropertyOptional({
    description: `Зорельоти які присутні в фільмі`,
    type: [Number],
    example: [3],
  })
  @IsIdArray('starships')
  starships?: number[];

  @ApiPropertyOptional({
    description: `Транспорт який присутній в фільмі`,
    type: [Number],
    example: [4],
  })
  @IsIdArray('vehicles')
  vehicles?: number[];

  @ApiPropertyOptional({
    description: `Раси які присутні в фільмі`,
    type: [Number],
    example: [5],
  })
  @IsIdArray('species')
  species?: number[];
}
