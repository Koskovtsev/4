import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { IsIdArray } from '../../../common/decorators/is-id-array.decorator.js';

export class CreatePersonDto {
  @ApiProperty({
    description: `Ім'я персонажа`,
    type: String,
    example: `Luke Skywalker`,
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiPropertyOptional({
    description: `Зріст персонажа в см`,
    type: Number,
    nullable: true,
    example: 182,
  })
  @IsOptional()
  @IsInt({ message: 'Зріст має бути цілим числом' })
  @IsPositive({ message: 'Зріст має бути додатним числом' })
  @IsNotEmpty()
  height: number | null;

  @ApiPropertyOptional({
    description: `Вага персонажа в кг`,
    type: Number,
    nullable: true,
    example: 77,
  })
  @IsOptional()
  @IsNumber()
  @IsPositive({ message: 'Вага має бути додатним числом' })
  @IsNotEmpty()
  mass: number | null;

  @ApiProperty({
    description: `Колір волосся персонажа`,
    type: String,
    example: `Black`,
  })
  @IsNotEmpty()
  @IsString()
  hair_color: string;

  @ApiProperty({
    description: `Колір шкіри персонажа`,
    type: String,
    example: `fair`,
  })
  @IsNotEmpty()
  @IsString()
  skin_color: string;

  @ApiProperty({
    description: `Колір очей персонажа`,
    type: String,
    example: `blue-gray`,
  })
  @IsNotEmpty()
  @IsString()
  eye_color: string;

  @ApiProperty({
    description: `Рік народження персонажа`,
    type: String,
    example: `57BBY`,
  })
  @IsNotEmpty()
  @IsString()
  birth_year: string;

  @ApiProperty({
    description: `Стать персонажа`,
    type: String,
    example: `male`,
  })
  @IsNotEmpty()
  @IsString()
  gender: string;

  @ApiProperty({
    description: `Планета походження персонажа`,
    type: Number,
    example: `20`,
  })
  @IsPositive({ message: `Айді планети має бути додатнім` })
  @IsInt({ message: `Айді планети має бути числом` })
  @IsNotEmpty({ message: `Айді планети обов'язково` })
  homeworld: number;

  @ApiPropertyOptional({
    description: `Фільми в яких присутній персонаж`,
    type: [Number],
    example: [2],
  })
  @IsIdArray('films')
  films?: number[];

  @ApiPropertyOptional({
    description: `Раса персонажа`,
    type: [Number],
    example: [1],
  })
  @IsIdArray('species')
  species?: number[];

  @ApiPropertyOptional({
    description: `Транспорт персонажа`,
    type: [Number],
    example: [10],
  })
  @IsIdArray('vehicles')
  vehicles?: number[];

  @ApiPropertyOptional({
    description: 'Космольоти персонажа',
    type: [Number],
    example: [5],
  })
  @IsIdArray('starships')
  starships?: number[];
}
