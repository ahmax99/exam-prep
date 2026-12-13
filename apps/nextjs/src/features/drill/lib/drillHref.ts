import type { DrillLauncherParams } from '@/features/drill/schemas/drillLauncherParams.schema'

type DrillHrefParams = Pick<DrillLauncherParams, 'scopeKind'> &
  Partial<Pick<DrillLauncherParams, 'scopeValue' | 'limit'>>

export const drillHref = (
  certSlug: string,
  { scopeKind, scopeValue = '', limit }: DrillHrefParams
) => {
  const query = [
    `scopeKind=${scopeKind}`,
    `scopeValue=${encodeURIComponent(scopeValue)}`
  ]
  if (limit !== undefined) query.push(`limit=${limit}`)

  return `/${certSlug}/drill?${query.join('&')}`
}
