"use client";
import React from "react";
import { ArrowRightLeft, TrendingUp, Wallet, RefreshCw } from "lucide-react";
import { SummaryCard } from "../../components/dashboard/SummaryCard";
import { RecentTransactions } from "../../components/dashboard/RecentTransactions";
import { RevenueChart } from "../../components/dashboard/RevenueChart";
import { PaymentMethodChart } from "../../components/dashboard/PaymentMethodChart";
import { TransactionVolumeChart } from "../../components/dashboard/TransactionVolumeChart";
export default function Dashboard() {
  // Mock data
  const recentTransactions = [
    {
      id: "39218",
      customer: "Sarah Johnson",
      amount: "$1,200.00",
      method: "Credit Card",
      status: "success" as const,
      date: "Today, 10:45 AM",
    },
    {
      id: "39217",
      customer: "Michael Chen",
      amount: "$890.50",
      method: "PayPal",
      status: "pending" as const,
      date: "Today, 09:32 AM",
    },
    {
      id: "39216",
      customer: "Emma Wilson",
      amount: "$2,400.00",
      method: "Bank Transfer",
      status: "success" as const,
      date: "Yesterday, 3:15 PM",
    },
    {
      id: "39215",
      customer: "James Rodriguez",
      amount: "$150.75",
      method: "UPI",
      status: "failed" as const,
      date: "Yesterday, 11:20 AM",
    },
    {
      id: "39214",
      customer: "Olivia Smith",
      amount: "$749.99",
      method: "Credit Card",
      status: "refunded" as const,
      date: "23 May, 2023",
    },
  ];
  const revenueData = [
    {
      date: "01 May",
      revenue: 12000,
      transactions: 145,
    },
    {
      date: "05 May",
      revenue: 15000,
      transactions: 138,
    },
    {
      date: "10 May",
      revenue: 13000,
      transactions: 120,
    },
    {
      date: "15 May",
      revenue: 18000,
      transactions: 160,
    },
    {
      date: "20 May",
      revenue: 16000,
      transactions: 142,
    },
    {
      date: "25 May",
      revenue: 21000,
      transactions: 170,
    },
    {
      date: "30 May",
      revenue: 19000,
      transactions: 155,
    },
  ];
  const paymentMethodData = [
    {
      name: "Credit Card",
      value: 45,
      color: "#8884d8",
    },
    {
      name: "UPI",
      value: 25,
      color: "#82ca9d",
    },
    {
      name: "Bank Transfer",
      value: 15,
      color: "#ffc658",
    },
    {
      name: "PayPal",
      value: 10,
      color: "#ff8042",
    },
    {
      name: "Crypto",
      value: 5,
      color: "#0088fe",
    },
  ];
  const volumeData = [
    {
      name: "Mon",
      volume: 120,
    },
    {
      name: "Tue",
      volume: 145,
    },
    {
      name: "Wed",
      volume: 135,
    },
    {
      name: "Thu",
      volume: 160,
    },
    {
      name: "Fri",
      volume: 180,
    },
    {
      name: "Sat",
      volume: 90,
    },
    {
      name: "Sun",
      volume: 75,
    },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your payment gateway.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Total Transactions"
          value="12,846"
          change={{
            value: "12.5%",
            positive: true,
          }}
          icon={<ArrowRightLeft size={20} className="text-blue-500" />}
          iconBg="bg-blue-100 dark:bg-blue-900/30"
        />
        <SummaryCard
          title="Total Revenue"
          value="$284,391.43"
          change={{
            value: "8.2%",
            positive: true,
          }}
          icon={<TrendingUp size={20} className="text-green-500" />}
          iconBg="bg-green-100 dark:bg-green-900/30"
        />
        <SummaryCard
          title="Pending Payouts"
          value="$58,947.22"
          icon={<Wallet size={20} className="text-amber-500" />}
          iconBg="bg-amber-100 dark:bg-amber-900/30"
        />
        <SummaryCard
          title="Refunds/Chargebacks"
          value="$4,287.51"
          change={{
            value: "2.1%",
            positive: false,
          }}
          icon={<RefreshCw size={20} className="text-red-500" />}
          iconBg="bg-red-100 dark:bg-red-900/30"
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={revenueData} />
        </div>
        <div>
          <PaymentMethodChart data={paymentMethodData} />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <TransactionVolumeChart data={volumeData} />
        </div>
        <div className="lg:col-span-2">
          <RecentTransactions transactions={recentTransactions} />
        </div>
      </div>
    </div>
  );
}
