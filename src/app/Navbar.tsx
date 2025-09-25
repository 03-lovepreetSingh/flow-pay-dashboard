"use client";
import React, { useState } from "react";
import { Search, Bell, ChevronDown, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 md:px-6">
      <div className="relative w-full max-w-md">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
          size={18}
        />
        <input
          type="search"
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-1.5 rounded-lg bg-accent/50 border border-border focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-lg hover:bg-accent/50"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-1.5 rounded-lg hover:bg-accent/50 relative"
          >
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-destructive rounded-full"></span>
          </button>
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-card border border-border rounded-lg shadow-lg z-50 overflow-hidden">
              <div className="p-3 border-b border-border">
                <h3 className="font-medium">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                <div className="p-3 border-b border-border hover:bg-accent/30 cursor-pointer">
                  <p className="text-sm font-medium">New payment received</p>
                  <p className="text-xs text-muted-foreground">
                    $1,200.00 from John Doe
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    10 minutes ago
                  </p>
                </div>
                <div className="p-3 border-b border-border hover:bg-accent/30 cursor-pointer">
                  <p className="text-sm font-medium">Payout completed</p>
                  <p className="text-xs text-muted-foreground">
                    $5,750.00 to your bank account
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    2 hours ago
                  </p>
                </div>
                <div className="p-3 hover:bg-accent/30 cursor-pointer">
                  <p className="text-sm font-medium">
                    Failed transaction alert
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Transaction #84930 failed
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Yesterday
                  </p>
                </div>
              </div>
              <div className="p-2 text-center border-t border-border">
                <button className="text-sm text-primary hover:underline">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center space-x-2 rounded-lg hover:bg-accent/50 py-1 px-2"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
              JD
            </div>
            <span className="hidden md:block">John Doe</span>
            <ChevronDown size={16} />
          </button>
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
              <div className="p-3 border-b border-border">
                <p className="font-medium">John Doe</p>
                <p className="text-sm text-muted-foreground">
                  john@example.com
                </p>
              </div>
              <div className="p-1">
                <button className="w-full text-left px-3 py-2 text-sm hover:bg-accent/50 rounded-md">
                  Profile
                </button>
                <button className="w-full text-left px-3 py-2 text-sm hover:bg-accent/50 rounded-md">
                  Account Settings
                </button>
                <button className="w-full text-left px-3 py-2 text-sm hover:bg-accent/50 rounded-md">
                  API Documentation
                </button>
                <button className="w-full text-left px-3 py-2 text-sm hover:bg-accent/50 rounded-md">
                  Support
                </button>
              </div>
              <div className="p-1 border-t border-border">
                <button className="w-full text-left px-3 py-2 text-sm text-destructive hover:bg-accent/50 rounded-md">
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
