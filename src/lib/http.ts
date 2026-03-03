import { createMiddleware } from '@tanstack/react-start'
import { useAuthSession } from './session'

const API_BASE_URL = 'http://localhost:5123'


/**
 * A custom typed fetch wrapper that automatically injects the Bearer token
 */
async function typedAuthFetch<T>(
  url: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const headers = new Headers(options.headers)

  // 1. Inject the JWT Bearer token if it exists
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  // 2. Automatically set JSON headers for requests with a body
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const endpoint = url.startsWith('http') ? url : `${API_BASE_URL}${url}`

  // 3. Intercept outgoing request to your .NET backend
  const response = await fetch(endpoint, {
    ...options,
    headers,
  })

  // 4. Handle errors appropriately
  if (!response.ok) {
    const errorBody = await response.text().catch(() => 'Unknown Error')
    throw new Error(`API Error ${response.status}: ${errorBody}`)
  }

  // Handle empty 204 No Content responses safely
  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return {} as T
  }

  // 5. Properly type the response returning a generic <T>
  return (await response.json()) as T
}

/**
 * Server Middleware to inject dependencies and intercept API calls
 */
export const apiMiddleware = createMiddleware().server(async ({ next }) => {
  // Read token from the secure session storage
  const session = await useAuthSession()
  const token = session.data.token 

  // We expose a handy typed API client via the middleware context
  // This allows you to avoid manually passing headers in every createServerFn
  return next({
    context: {
      api: {
        get: <T>(url: string, options?: RequestInit) =>
          typedAuthFetch<T>(url, { ...options, method: 'GET' }, token),

        post: <T>(url: string, body: any, options?: RequestInit) =>
          typedAuthFetch<T>(
            url,
            { ...options, method: 'POST', body: JSON.stringify(body) },
            token
          ),

        put: <T>(url: string, body: any, options?: RequestInit) =>
          typedAuthFetch<T>(
            url,
            { ...options, method: 'PUT', body: JSON.stringify(body) },
            token
          ),

        delete: <T>(url: string, options?: RequestInit) =>
          typedAuthFetch<T>(url, { ...options, method: 'DELETE' }, token),
      },
    },
  })
})
