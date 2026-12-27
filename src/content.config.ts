import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TAGS } from './data/tags';

const experience = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
    schema: z.object({
        title: z.string(),
        company: z.string(),
        date: z.string(),
        startDate: z.string().optional(),
        employmentType: z.string().optional(),
        location: z.string().optional(),
        technologies: z.array(z.string()).optional(),
    }),
});

const projects = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        image: image().optional(),
        tags: z.array(z.enum(Object.keys(TAGS) as [string, ...string[]])),
        link: z.string().optional(),
        linkLabel: z.string().optional(),
        github: z.string().optional(),
        type: z.enum(['work', 'personal']),
    }),
});

export const collections = {
    'experience': experience,
    'projects': projects,
};
