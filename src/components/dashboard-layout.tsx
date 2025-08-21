"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Home,
  Briefcase,
  Building2,
  MessageSquare,
  Github,
} from 'lucide-react';
import { Logo } from '@/components/logo';
import { UserNav } from '@/components/user-nav';
import { Button } from './ui/button';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Home, tooltip: 'Dashboard' },
  { href: '/jobs', label: 'Job Matches', icon: Briefcase, tooltip: 'Job Matches' },
  { href: '/insights', label: 'Company Insights', icon: Building2, tooltip: 'Company Insights' },
  { href: '/interview', label: 'Interview Prep', icon: MessageSquare, tooltip: 'Interview Prep' },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <Logo />
              <span className="text-lg font-semibold">CareerWise AI</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href}>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={item.tooltip}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <a
              href="https://github.com/firebase/genkit/tree/main/studio/samples/career-wise"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Github />
                <span>Source Code</span>
              </Button>
            </a>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="p-4 md:p-6 lg:p-8">
            <header className="flex items-center justify-between md:justify-end mb-6">
              <div className="md:hidden">
                <SidebarTrigger />
              </div>
              <UserNav />
            </header>
            <main>{children}</main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
