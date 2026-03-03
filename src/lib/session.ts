import { useSession } from '@tanstack/react-start/server'

type SessionData = {
  token?: string | null
}

export const useAuthSession = () => {
  return useSession<SessionData>({
    password: process.env.SESSION_PASSWORD || 'super-secret-password-at-least-32-chars', // Replace with secure env variable
  })
}
