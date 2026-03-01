import { createFileRoute } from '@tanstack/react-router'
import {
  BookOpen,
  Users,
  TrendingUp,
  Star,
  Calendar,
  AlertTriangle,
  ArrowRight,
  Search,
  BookMarked
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Badge } from '#/components/ui/badge'
import { Progress } from '#/components/ui/progress'

export const Route = createFileRoute('/(main)/')({ component: DashboardPage })

function DashboardPage() {
  
  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl bg-[#111827] px-6 py-8 text-white shadow-sm">
        <div>
          <p className="text-sm font-medium text-teal-400">Instructor Portal</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">Dy Google</h2>
          <p className="mt-1 text-sm text-slate-400">1 courses • 1 students enrolled</p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-teal-500 hover:bg-teal-600 text-white border-0">
            <BookMarked className="mr-2 h-4 w-4" />
            New Course
          </Button>
          <div className="relative w-48 hidden sm:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <Input 
              type="search" 
              placeholder="Search..." 
              className="w-full bg-white text-slate-900 pl-9 border-0 h-9"
            />
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-2">
        {/* Active Courses */}
        <Card className="border-0 shadow-sm rounded-xl">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-500">Active Courses</span>
              <span className="text-3xl font-bold text-slate-900">1</span>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-600">
              <BookOpen className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        {/* Total Students */}
        <Card className="border-0 shadow-sm rounded-xl">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-500">Total Students</span>
              <span className="text-3xl font-bold text-slate-900">1</span>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <Users className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        {/* Avg. Progress */}
        <Card className="border-0 shadow-sm rounded-xl">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-500">Avg. Progress</span>
              <span className="text-3xl font-bold text-slate-900">0%</span>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
              <TrendingUp className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        {/* Instructor Rating */}
        <Card className="border-0 shadow-sm rounded-xl">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-500">Instructor Rating</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900">N/A</span>
              </div>
              <span className="text-xs text-slate-400">0 reviews</span>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-500">
              <Star className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Middle Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Today's Classes */}
        <Card className="border-0 shadow-sm lg:col-span-2 rounded-xl flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-800">
              <Calendar className="h-5 w-5 text-teal-600" />
              Today's Classes
            </CardTitle>
            <a href="#" className="flex items-center text-sm font-medium text-teal-600 hover:underline">
              Manage <ArrowRight className="ml-1 h-3 w-3" />
            </a>
          </CardHeader>
          <CardContent className="flex flex-1 items-center justify-center min-h-[160px]">
            <div className="flex flex-col items-center justify-center text-center">
              <Calendar className="h-10 w-10 text-slate-200 mb-2" />
              <p className="text-sm text-slate-400">No classes scheduled for today</p>
            </div>
          </CardContent>
        </Card>

        {/* Student Alerts */}
        <Card className="border-0 shadow-sm rounded-xl">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-800">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Student Alerts
              <Badge variant="secondary" className="bg-amber-100 text-amber-700 ml-1 hover:bg-amber-100">
                1
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-0">
            <div className="flex items-center justify-between rounded-lg bg-orange-50/50 p-3 border border-orange-100/50">
              <div>
                <p className="text-sm font-medium text-slate-900">Abner Bagalawis</p>
                <p className="text-xs text-slate-500">PDOS</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-amber-600">0%</p>
                <p className="text-[10px] text-slate-400 uppercase">progress</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Class Performance Snapshot */}
        <Card className="border-0 shadow-sm lg:col-span-2 rounded-xl">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-800">
              <TrendingUp className="h-5 w-5 text-teal-600" />
              Class Performance Snapshot
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-900">PDOS</span>
                <span className="text-slate-500 text-xs">1 students • 0 done</span>
              </div>
              <div className="flex items-center gap-3">
                <Progress value={0} className="h-2 bg-slate-100 flex-1 [&>div]:bg-teal-500" />
                <span className="text-sm font-medium text-slate-500 w-8 text-right">0%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* My Rating */}
        <Card className="border-0 shadow-sm rounded-xl">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-800">
              <Star className="h-5 w-5 text-amber-400" />
              My Rating
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <span className="text-5xl font-bold text-slate-900">N/A</span>
            <div className="flex items-center gap-1 mt-2 text-slate-200">
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
            </div>
            <p className="mt-3 text-xs text-slate-400">0 reviews across 0 courses</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
