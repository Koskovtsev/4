import { applyDecorators } from '@nestjs/common';
import {
  ArrayUnique,
  IsArray,
  IsInt,
  IsOptional,
  IsPositive,
} from 'class-validator';

export function IsIdArray(fieldName: string) {
  return applyDecorators(
    IsOptional(),
    IsArray({ message: `${fieldName} має бути масивом` }),
    ArrayUnique({
      message: `Айді у масиві ${fieldName} не повинні дублюватися`,
    }),
    IsInt({
      each: true,
      message: `Кожен елемент ${fieldName} має бути цілим числом`,
    }),
    IsPositive({
      each: true,
      message: `Кожен елемент ${fieldName} має бути додатним числом`,
    }),
  );
}
