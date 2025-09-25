"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ArrowRightLeft,
  CreditCard,
  FileText,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useSidebar } from "../context/SidebarContext";
import { useTheme } from "../context/ThemeContext";
interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  collapsed: boolean;
  isActive: boolean;
}
function NavItem({ to, icon, label, collapsed, isActive }: NavItemProps) {
  return (
    <Link
      href={to}
      className={`flex items-center px-4 py-3 ${
        collapsed ? "justify-center" : ""
      } ${
        isActive
          ? "text-primary bg-accent/50 font-medium"
          : "text-muted-foreground hover:bg-accent/30"
      } rounded-lg transition-all duration-200`}
    >
      <span className={`${collapsed ? "text-xl" : ""}`}>{icon}</span>
      {!collapsed && <span className="ml-3">{label}</span>}
    </Link>
  );
}
export function Sidebar() {
  const { collapsed, toggleSidebar } = useSidebar();
  const { theme } = useTheme();
  const pathname = usePathname();
  return (
    <div
      className={`fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-30 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      <div className="flex items-center h-16 px-4">
        {!collapsed && (
          <div className="text-xl font-bold text-primary">PayDash</div>
        )}
        <button
          onClick={toggleSidebar}
          className={`p-1.5 rounded-lg bg-accent hover:bg-accent/80 text-accent-foreground ${
            collapsed ? "mx-auto" : "ml-auto"
          }`}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
      <nav className="mt-6 px-2 space-y-1">
        <NavItem
          to="/"
          icon={<LayoutDashboard size={collapsed ? 22 : 18} />}
          label="Dashboard"
          collapsed={collapsed}
          isActive={pathname === "/"}
        />
        <NavItem
          to="/transactions"
          icon={<ArrowRightLeft size={collapsed ? 22 : 18} />}
          label="Transactions"
          collapsed={collapsed}
          isActive={pathname === "/transactions"}
        />
        <NavItem
          to="/payouts"
          icon={<CreditCard size={collapsed ? 22 : 18} />}
          label="Payouts"
          collapsed={collapsed}
          isActive={pathname === "/payouts"}
        />
        <NavItem
          to="/invoices"
          icon={<FileText size={collapsed ? 22 : 18} />}
          label="Invoices"
          collapsed={collapsed}
          isActive={pathname === "/invoices"}
        />
        <NavItem
          to="/customers"
          icon={<Users size={collapsed ? 22 : 18} />}
          label="Customers"
          collapsed={collapsed}
          isActive={pathname === "/customers"}
        />
        <NavItem
          to="/settings"
          icon={<Settings size={collapsed ? 22 : 18} />}
          label="Settings"
          collapsed={collapsed}
          isActive={pathname === "/settings"}
        />
      </nav>
    </div>
  );
}
