"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  Briefcase,
  CreditCard,
  DollarSign,
  Home,
  Settings,
  Target,
  TrendingUp,
  User,
  Wallet,
  Award,
  BookOpen,
  Bell,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { TexLogo } from "@/components/tex-logo"
import { useAuth } from "@/components/auth-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

/**
 * DashboardSidebar - Main navigation sidebar for the dashboard
 *
 * Features:
 * - Organized navigation with grouped menu items
 * - Active state highlighting
 * - User profile section
 * - Collapsible design
 * - Icons for better UX
 */

// Navigation menu items organized by category
const navigationItems = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: Home,
      },
      {
        title: "Portfolio",
        url: "/dashboard/portfolio",
        icon: Briefcase,
      },
      {
        title: "Analytics",
        url: "/dashboard/analytics",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "Investments",
    items: [
      {
        title: "Investments",
        url: "/dashboard/investments",
        icon: TrendingUp,
      },
      {
        title: "Tasks",
        url: "/dashboard/tasks",
        icon: Target,
      },
      {
        title: "Rewards",
        url: "/dashboard/rewards",
        icon: Award,
      },
    ],
  },
  {
    title: "Financial",
    items: [
      {
        title: "Wallet",
        url: "/dashboard/wallet",
        icon: Wallet,
      },
      {
        title: "Transactions",
        url: "/dashboard/transactions",
        icon: DollarSign,
      },
      {
        title: "Withdrawals",
        url: "/dashboard/withdrawals",
        icon: CreditCard,
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        title: "Profile",
        url: "/dashboard/profile",
        icon: User,
      },
      {
        title: "Education",
        url: "/dashboard/education",
        icon: BookOpen,
      },
      {
        title: "Notifications",
        url: "/dashboard/notifications",
        icon: Bell,
      },
      {
        title: "Settings",
        url: "/dashboard/settings",
        icon: Settings,
      },
    ],
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <Sidebar variant="inset">
      {/* Sidebar Header */}
      <SidebarHeader>
        <div className="flex items-center gap-2 px-4 py-2">
          <TexLogo className="h-8 w-8" />
          <span className="text-xl font-bold">Tex</span>
        </div>
      </SidebarHeader>

      {/* Sidebar Content */}
      <SidebarContent>
        {navigationItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                      <Link href={item.url}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* Sidebar Footer */}
      <SidebarFooter>
        <div className="flex items-center gap-3 p-4">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
            <AvatarFallback>
              {user?.name
                ?.split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={logout} className="text-xs">
            Logout
          </Button>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
