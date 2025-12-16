import { config } from "@/lib/config"
import type { Database } from "@/lib/database.types"
import { createServerClient, type CookieOptions } from "@supabase/ssr"
import { cookies } from "next/headers"

// 👇 ahora es async
export async function createServer() {
  // En Next 15 cookies() debe esperarse
  const cookieStore = await cookies()

  return createServerClient<Database>(config.supabase.url, config.supabase.anonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value
      },
      set(name: string, value: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value, ...options })
        } catch {
          // Ignorable en algunos contextos de Server Components
        }
      },
      remove(name: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value: "", ...options })
        } catch {
          // Ídem que en set()
        }
      },
    },
  })
}
