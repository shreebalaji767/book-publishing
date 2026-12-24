import {defineCollection,z} from 'astro:content';
import {glob} from 'astro/loaders';
const chapters=defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/chapters'}),schema:z.object({bookId:z.string(),bookSlug:z.string(),number:z.number().int().positive(),title:z.string(),published:z.boolean().default(false)})});
export const collections={chapters};