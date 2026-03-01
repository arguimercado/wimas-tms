import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '#/components/ui/form'

const formSigninSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters long'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
})

type FormValues = z.infer<typeof formSigninSchema>

const FormSignin = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSigninSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const onSubmit = (values: FormValues) => {
    console.log('Form Submit:', values)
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

        <Button
          type="submit"
          variant="outline"
          className="w-full h-11 rounded-lg font-bold text-slate-900 border-slate-200 hover:bg-slate-50 mt-4 shadow-none"
        >
          Sign In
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