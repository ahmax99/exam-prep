import { z } from 'zod'

import { ScopeKind } from '@/lib/prismaEnums'

// The whole cert and all bookmarks need no value; every other scope names one.
const SCOPES_WITHOUT_VALUE: ReadonlySet<ScopeKind> = new Set([
  'CERT',
  'BOOKMARKS'
])

export const requireScopeValue = (
  scope: { scopeKind: ScopeKind; scopeValue: string },
  context: z.RefinementCtx
) => {
  if (scope.scopeValue === '' && !SCOPES_WITHOUT_VALUE.has(scope.scopeKind))
    context.addIssue({
      code: 'custom',
      path: ['scopeValue'],
      message: `scopeValue is required for scopeKind "${scope.scopeKind}"`
    })
}

export const scopeKindSchema = z.enum(ScopeKind)
export const scopeValueSchema = z.string().trim().max(200)

export const startRunSchema = z
  .object({
    scopeKind: scopeKindSchema,
    scopeValue: scopeValueSchema,
    certSlug: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .regex(/^[a-z0-9-]+$/),

    limit: z.number().int().min(1).optional()
  })
  .superRefine(requireScopeValue)

export type StartRunInput = z.infer<typeof startRunSchema>
