"use client";
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "../../context/ThemeContext";
interface VolumeData {
  name: string;
  volume: number;
}
interface TransactionVolumeChartProps {
  data: VolumeData[];
}
export function TransactionVolumeChart({ data }: TransactionVolumeChartProps) {
  const { theme } = useTheme();
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="font-medium">Transaction Volume</h3>
        <p className="text-sm text-muted-foreground">Daily transaction count</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme === "dark" ? "#333" : "#eee"}
            />
            <XAxis
              dataKey="name"
              tick={{
                fontSize: 12,
              }}
              tickLine={false}
              axisLine={false}
              stroke={theme === "dark" ? "#666" : "#999"}
            />
            <YAxis
              tick={{
                fontSize: 12,
              }}
              tickLine={false}
              axisLine={false}
              stroke={theme === "dark" ? "#666" : "#999"}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: theme === "dark" ? "#1f2937" : "white",
                borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
                borderRadius: "0.375rem",
              }}
            />
            <Bar dataKey="volume" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
