import { existsSync, readFileSync, writeFileSync } from 'fs';
import { Book } from './db.js';
import { toGrayscale } from '../shared/images.js';

export async function getCovers(books: Book[]): Promise<string[]> {
  const coverPaths = await Promise.all(
    books.map(async (b) => {
      if (b.status == 'dnf' && b.coverPath) {
        const grayCoverPath = `${b.coverPath.split('.')[0]}_gray.jpg`;

        if (!existsSync(grayCoverPath)) {
          const cover = readFileSync(b.coverPath);
          const grayCover = await toGrayscale(cover);
          writeFileSync(grayCoverPath, grayCover);
        }

        return grayCoverPath;
      }
      return b.coverPath;
    })
  );

  return coverPaths.filter((c) => c !== null);
}
