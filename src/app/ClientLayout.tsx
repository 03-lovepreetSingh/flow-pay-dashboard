"use client";
import { useSidebar } from "../context/SidebarContext";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className={`flex flex-col flex-1 transition-all duration-300 ${collapsed ? "ml-16" : "ml-64"}`}>
        <Navbar />
        <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}