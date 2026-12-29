import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Products',
      titleField: 'title',
      sortBy: 'order',
      sortOrder: 'asc',
      schema: z.object({
        title: z.string().min(1),
        category: z.enum(['mattresses', 'beds', 'sofas', 'accessories']),
        type: z.string().min(1).meta({ description: 'Shown above the name, e.g. Orthopedic Mattress' }),
        collections: z
          .array(z.string())
          .default([])
          .meta({ description: 'Filter groups on the collection page, e.g. Orthopedic, King Size' }),
        description: fields.textarea(),
        image: fields.image(),
        imageAlt: z.string().min(1),
        sizes: z.array(z.string()).default([]),
        features: z.array(z.string()).default([]),
        bestseller: z.boolean().default(false),
        featured: z.boolean().default(false),
        order: z.number().default(100),
        status: z.enum(['draft', 'published']).default('published'),
        seoTitle: z.string().optional(),
        seoDescription: z.string().optional(),
      }),
    }),
    blog: defineCollection({
      label: 'Blog',
      schema: defaultSchema.extend({
        imageAlt: z.string().optional(),
        seoTitle: z.string().optional(),
        category: z.enum(['Mattresses', 'Beds', 'Sofas', 'Sleep']).default('Sleep'),
        relatedProducts: z.array(fields.reference('products')).default([]),
      }),
    }),
    testimonials: defineCollection({
      label: 'Testimonials',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        location: z.string().optional(),
        quote: fields.textarea(),
        product: z.string().optional(),
        status: z.enum(['draft', 'published']).default('draft'),
      }),
    }),
    instagram: defineCollection({
      label: 'Instagram Gallery',
      body: false,
      titleField: 'caption',
      sortBy: 'order',
      sortOrder: 'asc',
      schema: z.object({
        caption: z.string().min(1),
        image: fields.image(),
        postUrl: fields.url().optional(),
        order: z.number().default(100),
      }),
    }),
  },
})
