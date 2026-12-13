import { type NextRequest, NextResponse } from 'next/server'

import { retryRunSchema } from '@/features/drill/schemas/retryRun.schema'
import { retryRun } from '@/features/drill/server/api'
import { parseJsonBody } from '@/lib/requestInput'
import { withRequestLogging } from '@/lib/requestLogging'

import { parseRunId, type RunRouteContext } from '../runRouteContext'

export const POST = withRequestLogging<RunRouteContext>(
  async (request: NextRequest, context) => {
    const [runId, { only }] = await Promise.all([
      parseRunId(context),
      parseJsonBody(request, retryRunSchema, 'Invalid retry payload')
    ])
    return NextResponse.json(await retryRun(runId, only), { status: 201 })
  }
)
