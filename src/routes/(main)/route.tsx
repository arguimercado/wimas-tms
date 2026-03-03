import { createFileRoute, Outlet, Link } from '@tanstack/react-router'
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  User,
  LogOut,
  Compass,
  Menu,
  UserIcon,
} from 'lucide-react'
import { Button } from '#/components/ui/button'
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from '#/components/ui/drawer'
import { Avatar, AvatarFallback, AvatarImage } from '#/components/ui/avatar'

export const Route = createFileRoute('/(main)')({
  component: RouteComponent,
})

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Crew', href: '/classes', icon: Users },
  { name: 'Modules', href: '/modules', icon: BookOpen },
  { name: 'Instructors', href: '/courses', icon: UserIcon },
  { name: 'Invoices', href: '/invoices', icon: FileText },
  { name: 'My Profile', href: '/profile', icon: User },
]

function SidebarContent() {
  return (
    <div className="flex h-full flex-col bg-[#111827] text-slate-300">
      <div className="flex items-center gap-3 p-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/20 text-teal-400">
          <Compass className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white leading-tight">WIMAS</h1>
          <p className="text-[10px] font-semibold tracking-widest text-teal-400 uppercase">Training Management</p>
        </div>
      </div>

      <div className="flex-1 px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = item.name === 'Dashboard'
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-teal-500/10 text-teal-400'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
              {isActive && (
                <div className="ml-auto h-2 w-2 rounded-full bg-teal-400" />
              )}
            </Link>
          )
        })}
      </div>

      <div className="p-4">
        <div className="mb-4 rounded-xl bg-slate-800/50 p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 hidden">
              <AvatarImage src="" />
              <AvatarFallback>DG</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-white">Dy Google</p>
              <p className="text-xs text-slate-400">Instructor</p>
            </div>
          </div>
        </div>
        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  )
}

function RouteComponent() {
  return (
    <div className="flex min-h-screen w-full bg-[#f3f4f6]">
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <SidebarContent />
      </div>

      {/* Mobile Header & Drawer */}
      <div className="lg:pl-64 flex flex-col flex-1">
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between border-b bg-white px-4 shadow-sm sm:px-6 lg:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500/20 text-teal-400">
              <Compass className="h-5 w-5" />
            </div>
            <span className="font-bold text-[#111827]">CrewTrain</span>
          </div>
          <Drawer direction="left">
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open sidebar</span>
              </Button>
            </DrawerTrigger>
            <DrawerContent className="h-full w-64 rounded-none border-none mt-0">
              <SidebarContent />
            </DrawerContent>
          </Drawer>
        </div>

        {/* Main Content Area */}
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
