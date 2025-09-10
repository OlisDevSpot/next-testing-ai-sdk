import { hc } from "hono/client"

import type { AppRouter } from "@/server/app"
 
// eslint-disable-next-line node/no-process-env
export const honoClient = hc<AppRouter>(process.env.NEXT_PUBLIC_VERCEL_URL!)
