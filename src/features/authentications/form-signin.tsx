import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '#/components/ui/form'
import { toast } from 'sonner'
import { formSigninSchema, type FormSigninValues } from './types/form-schema'
import { signinHandler } from './server-functions/signin.functions'
import { useNavigate } from '@tanstack/react-router'

type FormValues = FormSigninValues

const FormSignin = () => {

  const [isPending, startTransition] = useTransition()
  const navigate = useNavigate();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSigninSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const onSubmit = (values: FormValues) => {
    startTransition(async () => {
      try {
        const result = await signinHandler({ data: values })
        if (result?.error) {
          form.setError('root', {
            type: 'manual',
            message: result.error,
          })
          toast.error(result.error)
        } else if (result?.success) {
          toast.success(result.success)
          navigate({ to: '/' })
        }

      }catch(error){
        console.log(error)
        toast.error('Something went wrong. Please try again later.')
      }
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormControl>
                  <Input
                    placeholder="Username"
                    type="text"
                    autoCapitalize="none"
                    autoComplete="username"
                    autoCorrect="off"
                    className="h-11 rounded-lg bg-zinc-50/50 border-slate-200"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormControl>
                  <Input
                    placeholder="Password"
                    type="password"
                    autoComplete="current-password"
                    className="h-11 rounded-lg bg-zinc-50/50 border-slate-200"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {form.formState.errors.root && (
          <div className="text-sm font-medium text-red-500 mt-2">
            {form.formState.errors.root.message}
          </div>
        )}

        <Button
          type="submit"
          disabled={isPending}
          variant="outline"
          className="w-full h-11 rounded-lg font-bold text-slate-900 border-slate-200 hover:bg-slate-50 mt-4 shadow-none disabled:opacity-50"
        >
          {isPending ? 'Signing in...' : 'Sign In'}
        </Button>

        <div className="text-center text-sm pt-2">
          <span className="text-slate-500">Don't have an account? </span>
          <a href="#" className="font-medium text-slate-900 hover:underline">
            Sign up
          </a>
        </div>
      </form>
    </Form>
  )
}

export default FormSignin