import sharp from 'sharp';

export async function toGrayscale(cover: Buffer): Promise<Buffer> {
  return await sharp(cover).grayscale().png().toBuffer();
}
