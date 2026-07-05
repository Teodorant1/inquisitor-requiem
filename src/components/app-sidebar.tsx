"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  FlaskConical,
  ClipboardList,
  Home,
  Settings,
  LogOut,
} from "lucide-react";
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
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarSeparator,
} from "~/components/ui/sidebar";
import { CogIcon } from "~/components/icons/cog-icon";
import { ThemeToggle } from "~/components/theme-toggle";
import { AnimatedBackground } from "~/components/animated-background";

const mainNavItems = [
  {
    title: "Command Center",
    href: "/app",
    icon: Home,
    description: "Overview & Status",
  },
  {
    title: "PDF Sanctification",
    href: "/app/sanctify",
    icon: FileText,
    description: "Upload & Protect PDFs",
  },
  {
    title: "Analysis Queue",
    href: "/app/analysis",
    icon: FlaskConical,
    description: "Test AI Resistance",
  },
  {
    title: "Test Management",
    href: "/app/tests",
    icon: ClipboardList,
    description: "Questions & Exams",
  },
];

export function AppSidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <AnimatedBackground />
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader className="border-sidebar-border border-b">
          <Link href="/" className="group flex items-center gap-3 px-2 py-2">
            <CogIcon className="text-primary h-8 w-8 transition-transform duration-1000 group-hover:rotate-180" />
            <span className="text-sidebar-foreground font-sans text-lg font-bold tracking-widest group-data-[collapsible=icon]:hidden">
              INQUISITOR
            </span>
          </Link>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="font-mono text-xs tracking-widest uppercase">
              Operations
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {mainNavItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      tooltip={item.title}
                    >
                      <Link href={item.href} className="font-mono">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarSeparator />

          <SidebarGroup>
            <SidebarGroupLabel className="font-mono text-xs tracking-widest uppercase">
              System
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Settings">
                    <Link href="/app/settings" className="font-mono">
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-sidebar-border border-t">
          <SidebarMenu>
            <SidebarMenuItem>
              <div className="flex items-center justify-between px-2 py-1">
                <span className="text-muted-foreground font-mono text-xs group-data-[collapsible=icon]:hidden">
                  Theme
                </span>
                <ThemeToggle />
              </div>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Sign Out">
                <button className="text-destructive hover:text-destructive font-mono">
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="border-border bg-background/80 flex h-14 items-center gap-4 border-b px-6 backdrop-blur-md">
          <SidebarTrigger />
          <div className="flex-1" />
          <span className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
            {mainNavItems.find((item) => item.href === pathname)?.description ??
              "Inquisitor Terminal"}
          </span>
        </header>
        <main className="flex-1 overflow-auto">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
