import { z } from 'zod'

export const caseStudySchema = z
  .strictObject({
    title: z.string().min(1),
    summary: z.string().min(1),
    role: z.string().min(1),
    year: z.number().int(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  })
  .refine((meta) => !meta.cover || meta.coverAlt !== undefined, {
    path: ['coverAlt'],
    message: 'Describe the cover image, or use "" if it is decorative',
  })

export type CaseStudyMeta = z.infer<typeof caseStudySchema>

export function parseCaseStudyMeta(file: string, data: unknown): CaseStudyMeta {
  const result = caseStudySchema.safeParse(data)
  if (!result.success) {
    throw new Error(
      `Invalid frontmatter in ${file}\n${z.prettifyError(result.error)}`,
    )
  }
  return result.data
}
