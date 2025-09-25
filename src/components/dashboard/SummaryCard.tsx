"use client";
import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface ChangeProps {
  value: string;
  positive?: boolean;
}

interface SummaryCardProps {
  title: string;
  value: string;
  change?: ChangeProps;
  icon: React.ReactNode;
  iconBg?: string;
}

export function SummaryCard({ title, value, change, icon, iconBg }: SummaryCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${iconBg || "bg-accent/50"}`}>{icon}</div>
        {change && (
          <div className={`flex items-center space-x-1 text-sm ${
            change.positive ? "text-green-500" : "text-red-500"
          }`}>
            {change.positive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span>{change.value}</span>
          </div>
        )}
      </div>
      <h3 className="text-2xl font-bold mb-1">{value}</h3>
      <p className="text-sm text-muted-foreground">{title}</p>
    </div>
  );
}