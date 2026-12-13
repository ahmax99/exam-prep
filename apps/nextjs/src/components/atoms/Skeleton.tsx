import { cn } from '@/utils/mergeClass'

// Match the corner of the thing the placeholder stands in for.
const SKELETON_RADII = {
  sm: 'rounded-[3px]',
  md: 'rounded-[4px]',
  lg: 'rounded-[5px]'
} as const

interface SkeletonProps {
  tone?: 'primary' | 'secondary'
  radius?: keyof typeof SKELETON_RADII
  className?: string
}

const Skeleton = ({
  tone = 'primary',
  radius = 'sm',
  className
}: Readonly<SkeletonProps>) => (
  <span
    className={cn(
      'block',
      SKELETON_RADII[radius],
      tone === 'primary' ? 'bg-skeleton' : 'bg-skeleton-muted',
      className
    )}
    data-slot="skeleton"
  />
)

interface SkeletonRegionProps {
  delayMs?: number
  className?: string
  children: React.ReactNode
}

const SkeletonRegion = ({
  delayMs = 0,
  className,
  children
}: Readonly<SkeletonRegionProps>) => (
  <div
    className={cn('animate-om-pulse', className)}
    style={{ animationDelay: `${delayMs}ms` }}
  >
    {children}
  </div>
)

export { Skeleton, SkeletonRegion }
