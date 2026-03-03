



import { createServerFn } from '@tanstack/react-start'
import { useAuthSession } from '../../../lib/session'
import { formSigninSchema } from '../types/form-schema'

export const signinHandler = createServerFn({ method: 'POST' })
  .inputValidator(formSigninSchema)
  .handler(async ({ data }) => {
    const { username, password } = data

    try {
      
      const response = await fetch('http://localhost:5123/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userName: username,
          password: password,
        }),
      })

      if (!response.ok) {
        return {
          error: 'Invalid username or password',
        }
      }

      const result = await response.json()

      // Set the token securely in the session state
      if (result.token) {
        const session = await useAuthSession()
        await session.update({
          token: result.token,
        })
      }

      return {
        success: 'Successfully signed in',
        data: result,
      }
    } catch (error) {
      console.log('error', error)
      return {
        error: 'Something went wrong. Please try again later.',
      }
    }
  })


