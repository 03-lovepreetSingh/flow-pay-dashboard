"use client";
import React from "react";

interface RevenueChartProps {
  data?: any[];
}

export function RevenueChart({ data = [] }: RevenueChartProps) {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-5">
      <h3 className="font-medium mb-4">Revenue Overview</h3>
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        Chart placeholder
      </div>
    </div>
  );
}