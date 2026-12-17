import { BadRequestException } from '@nestjs/common';
import { fileTypeFromBuffer } from 'file-type';

const ALLOWED: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

export async function assertImage(
  buffer: Buffer,
): Promise<{ mime: string; ext: string }> {
  const detected = await fileTypeFromBuffer(buffer);

  if (!detected || !(detected.mime in ALLOWED)) {
    throw new BadRequestException(
      'Дозволені лише JPEG, PNG або WebP зображення',
    );
  }
  return { mime: detected.mime, ext: ALLOWED[detected.mime] };
}
