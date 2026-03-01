import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#/components/ui/card'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/auth')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
    <div className="flex min-h-screen w-full font-sans">
      {/* Left Panel */}
      <div className="hidden lg:flex w-1/2 flex-col justify-between p-10 bg-gradient-to-br from-[#ff8c00] via-[#ff9d00] to-[#ffb700]">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white/20 bg-white/10 text-xl font-bold text-white shadow-sm backdrop-blur-sm">
            TM
          </div>
          <div className="flex flex-col text-white">
            <span className="text-xl font-bold leading-tight">Training Management</span>
            <span className="text-sm font-medium text-white/90">Training Management Platform</span>
          </div>
        </div>
        
        <div className="flex flex-col gap-4 text-white">
          <div>
            <h1 className="text-5xl font-extrabold tracking-tight">WIMAS Training Skill</h1>
            <p className="mt-3 text-lg font-medium text-white/90">Your training management platform.</p>
          </div>
          
          <div className="mt-6 flex gap-16">
            <div className="flex flex-col">
              <span className="text-4xl font-bold tracking-tight">99.9%</span>
              <span className="mt-1 text-sm font-medium text-white/80">Uptime guarantee</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-bold tracking-tight">24/7</span>
              <span className="mt-1 text-sm font-medium text-white/80">Faculty support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex w-full lg:w-1/2 flex-col items-center justify-center bg-zinc-50 p-6">
        <div className="w-full max-w-[420px]">
          <Card className="border-0 shadow-sm rounded-2xl bg-white p-2">
            <CardHeader className="space-y-2 text-center pb-6">
              <CardTitle className="text-2xl font-semibold tracking-tight text-slate-900">
                Welcome back
              </CardTitle>
              <CardDescription className="text-slate-500">
                Use your credentials to access your workspace.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Outlet />
            </CardContent>
          </Card>
          
          <div className="mt-6 text-center text-sm text-slate-500">
            <a href="#" className="hover:text-slate-900 hover:underline">Need help? Contact your administrator.</a>
          </div>
        </div>
      </div>
    </div>
  </>
}
