import { type NextRequest, NextResponse } from 'next/server'

import { finishRun } from '@/features/drill/server/api'
import { withRequestLogging } from '@/lib/requestLogging'

import { parseRunId, type RunRouteContext } from '../runRouteContext'

export const POST = withRequestLogging<RunRouteContext>(
  async (_request: NextRequest, context) => {
    await finishRun(await parseRunId(context))
    return new NextResponse(null, { status: 204 })
  }
)
