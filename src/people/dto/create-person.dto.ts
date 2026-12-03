import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';

export class CreatePersonDto {
  @ApiProperty({
    description: `Ім'я персонажа`,
    type: String,
    example: `Luke Skywalker`,
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: `Зріст персонажа в см`,
    type: Number,
    nullable: true,
    example: 182,
  })
  @IsNumber()
  @IsNotEmpty()
  @IsNumber()
  height: number | null;

  @ApiProperty({
    description: `Вага персонажа в кг`,
    type: Number,
    nullable: true,
    example: 77,
  })
  @IsNumber()
  @IsNotEmpty()
  @IsNumber()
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
    type: String,
    example: `https://localhost:3000/api/planets/20/`,
  })
  @IsUrl(
    {
      protocols: ['http', 'https'],
      require_protocol: true,
      require_tld: false,
    },
    {
      message: 'homeworld має бути валідним http/https URL',
    },
  )
  @IsNotEmpty()
  @IsString()
  homeworld: string;

  @ApiProperty({
    description: `Фільми в яких присутній персонаж`,
    type: [String],
    example: [`https://localhost:3000/api/films/2/`],
  })
  @IsArray({ message: 'films має бути масивом' })
  @ArrayMaxSize(20, { message: 'Максимум 20 посилань у масиві' })
  @ArrayUnique({ message: 'Посилання у масиві не повинні дублюватися' })
  @IsUrl(
    {
      protocols: ['http', 'https'],
      require_protocol: true,
      require_tld: false,
    },
    {
      each: true,
      message: 'Кожен елемент films має бути валідним http/https URL',
    },
  )
  films: string[];

  @ApiPropertyOptional({
    description: `Раса персонажа`,
    type: [String],
    example: [`https://localhost:3000/api/species/1`],
  })
  @IsOptional()
  @IsArray({ message: 'Раса(species) має бути масивом' })
  @ArrayMaxSize(5, { message: 'Максимум 5 посилань у масиві' })
  @ArrayUnique({ message: 'Посилання у масиві не повинні дублюватися' })
  @IsUrl(
    {
      protocols: ['http', 'https'],
      require_protocol: true,
      require_tld: false,
    },
    {
      each: true,
      message: 'Кожен елемент species має бути валідним http/https URL',
    },
  )
  species?: string[];

  @ApiPropertyOptional({
    description: `Транспорт персонажа`,
    type: [String],
    example: [`https://localhost:3000/api/vehicles/1`],
  })
  @IsOptional()
  @IsArray({ message: 'Транспорт має бути масивом' })
  @ArrayMaxSize(20, { message: 'Максимум 20 посилань у масиві' })
  @ArrayUnique({ message: 'Посилання у масиві не повинні дублюватися' })
  @IsUrl(
    {
      protocols: ['http', 'https'],
      require_protocol: true,
      require_tld: false,
    },
    {
      each: true,
      message: 'Кожен елемент vehicles має бути валідним http/https URL',
    },
  )
  vehicles?: string[];

  @IsOptional()
  @ApiPropertyOptional({
    description: 'Космольоти персонажа',
    type: [String],
    example: ['https://localhost:3000/api/starships/1'],
  })
  @IsOptional()
  @IsArray({ message: 'starships має бути масивом' })
  @ArrayMaxSize(20, { message: 'Максимум 20 посилань у масиві' })
  @ArrayUnique({ message: 'Посилання у масиві не повинні дублюватися' })
  @IsUrl(
    {
      protocols: ['http', 'https'],
      require_protocol: true,
      require_tld: false,
    },
    {
      each: true,
      message: 'Кожен елемент starships має бути валідним http/https URL',
    },
  )
  starships?: string[];
}
