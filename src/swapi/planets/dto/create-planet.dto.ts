import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, IsPositive } from 'class-validator';
import { IsIdArray } from '../../../common/decorators/is-id-array.decorator.js';

export class CreatePlanetDto {
  @ApiProperty({
    description: `Назва планети`,
    type: String,
    example: `Alderaan`,
  })
  @IsNotEmpty({ message: `Назва планети обов'язкова` })
  @IsString()
  name: string;

  @ApiProperty({
    description: `Годин в сутках`,
    type: Number,
    example: `24`,
  })
  @IsNotEmpty({ message: 'Годин в сутках обов’язкові' })
  @IsInt({ message: 'Години в сутках має бути цілим числом' })
  @IsPositive({ message: 'Годин в сутках має бути додатним числом' })
  rotation_period: number;

  @ApiProperty({
    description: `Днів в році`,
    type: Number,
    example: `364`,
  })
  @IsNotEmpty({ message: 'Днів в році обов’язкові' })
  @IsInt({ message: 'Днів в році має бути цілим числом' })
  @IsPositive({ message: 'Днів в році має бути додатним числом' })
  orbital_period: number;

  @ApiProperty({
    description: `Діаметр`,
    type: Number,
    example: `12500`,
  })
  @IsNotEmpty({ message: 'Діаметр обов’язковий' })
  @IsInt({ message: 'Діаметр має бути цілим числом' })
  @IsPositive({ message: 'Діаметр має бути додатним числом' })
  diameter: number;

  @ApiProperty({
    description: `Клімат`,
    type: String,
    example: `помірний`,
  })
  @IsNotEmpty({ message: `Клімат планети обов'язковий` })
  @IsString()
  climate: string;

  @ApiProperty({
    description: `Сила гравітації`,
    type: String,
    example: `1 стандарт`,
  })
  @IsNotEmpty({ message: `Сила гравітації планети обов'язкова` })
  @IsString()
  gravity: string;

  @ApiProperty({
    description: `Тип поверхні`,
    type: String,
    example: `grasslands, mountains`,
  })
  @IsNotEmpty({ message: `Тип поверхні планети обов'язковий` })
  @IsString()
  terrain: string;

  @ApiProperty({
    description: `Відсоток води`,
    type: Number,
    example: `40`,
  })
  @IsNotEmpty({ message: 'Відсоток води обов’язковий' })
  @IsInt({ message: 'Відсоток води має бути цілим числом' })
  @IsPositive({ message: 'Відсоток води має бути додатним числом' })
  surface_water: number;

  @ApiProperty({
    description: `Населення`,
    type: Number,
    example: `2000000000000`,
  })
  @IsNotEmpty({ message: 'Населення планети обов’язковий' })
  @IsInt({ message: 'Населення планети має бути цілим числом' })
  @IsPositive({ message: 'Населення планети має бути додатним числом' })
  population: number;

  @ApiPropertyOptional({
    description: `Персонажі з цієї планети`,
    type: [Number],
    example: [2],
  })
  @IsIdArray('residents')
  residents?: number[];

  @ApiPropertyOptional({
    description: `Фільми в яких є ця планета`,
    type: [Number],
    example: [1],
  })
  @IsIdArray('films')
  films?: number[];
}
