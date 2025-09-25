"use client";
import React from "react";

interface PaymentMethodChartProps {
  data?: any[];
}

export function PaymentMethodChart({ data = [] }: PaymentMethodChartProps) {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-5">
      <h3 className="font-medium mb-4">Payment Methods</h3>
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        Chart placeholder
      </div>
    </div>
  );
}