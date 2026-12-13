import { HeroCard, Skeleton } from '@/components/atoms'

const RecommendedDrillSkeleton = () => (
  <HeroCard tone="skeleton">
    <div className="min-w-0">
      <div className="flex h-[13.5px] items-center">
        <Skeleton className="h-2 w-[124px]" tone="secondary" />
      </div>
      <div className="mt-3">
        <div className="flex h-8 items-center">
          <Skeleton className="h-[22px] w-[86%]" radius="md" tone="secondary" />
        </div>
        <div className="flex h-8 items-center sm:hidden">
          <Skeleton className="h-[22px] w-[52%]" radius="md" tone="secondary" />
        </div>
      </div>
    </div>

    <div className="flex flex-wrap items-end justify-between gap-6">
      <Skeleton className="h-[54px] w-[200px]" radius="lg" tone="secondary" />
      <Skeleton
        className="h-11 w-[132px] shrink-0"
        radius="md"
        tone="secondary"
      />
    </div>
  </HeroCard>
)

export { RecommendedDrillSkeleton }
