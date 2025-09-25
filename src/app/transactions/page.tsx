"use client";
import React, { useState } from "react";
import {
  Search,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
} from "lucide-react";
export default function Transactions() {
  const [currentPage, setCurrentPage] = useState(1);
  // Mock data
  const transactions = [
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
    {
      id: "39213",
      customer: "William Brown",
      amount: "$3,450.00",
      method: "Bank Transfer",
      status: "success" as const,
      date: "22 May, 2023",
    },
    {
      id: "39212",
      customer: "Sophia Lee",
      amount: "$525.25",
      method: "UPI",
      status: "success" as const,
      date: "21 May, 2023",
    },
    {
      id: "39211",
      customer: "Daniel Martinez",
      amount: "$1,875.50",
      method: "Credit Card",
      status: "success" as const,
      date: "20 May, 2023",
    },
    {
      id: "39210",
      customer: "Ava Garcia",
      amount: "$299.99",
      method: "PayPal",
      status: "failed" as const,
      date: "19 May, 2023",
    },
    {
      id: "39209",
      customer: "Ethan Wilson",
      amount: "$1,120.75",
      method: "Credit Card",
      status: "success" as const,
      date: "18 May, 2023",
    },
  ];
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle size={16} className="text-green-500" />;
      case "pending":
        return <Clock size={16} className="text-amber-500" />;
      case "failed":
        return <XCircle size={16} className="text-red-500" />;
      case "refunded":
        return <RefreshCw size={16} className="text-blue-500" />;
      default:
        return null;
    }
  };
  const getStatusText = (status: string) => {
    switch (status) {
      case "success":
        return <span className="text-green-500">Success</span>;
      case "pending":
        return <span className="text-amber-500">Pending</span>;
      case "failed":
        return <span className="text-red-500">Failed</span>;
      case "refunded":
        return <span className="text-blue-500">Refunded</span>;
      default:
        return null;
    }
  };
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Transactions</h1>
        <p className="text-muted-foreground">
          View and manage all your transactions.
        </p>
      </div>
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border flex flex-col sm:flex-row justify-between space-y-4 sm:space-y-0">
          <div className="relative w-full max-w-md">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
              size={18}
            />
            <input
              type="search"
              placeholder="Search transactions..."
              className="w-full pl-10 pr-4 py-1.5 rounded-lg bg-accent/50 border border-border focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex space-x-3">
            <button className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-border hover:bg-accent/50">
              <Filter size={16} />
              <span>Filter</span>
            </button>
            <button className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-border hover:bg-accent/50">
              <Download size={16} />
              <span>Export</span>
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-accent/30">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Transaction ID
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Customer
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Method
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-border hover:bg-accent/20"
                >
                  <td className="py-3 px-4 text-sm">#{transaction.id}</td>
                  <td className="py-3 px-4 text-sm">{transaction.customer}</td>
                  <td className="py-3 px-4 text-sm font-medium">
                    {transaction.amount}
                  </td>
                  <td className="py-3 px-4 text-sm">{transaction.method}</td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center space-x-1.5">
                      {getStatusIcon(transaction.status)}
                      <span>{getStatusText(transaction.status)}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {transaction.date}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <button className="text-primary hover:underline">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-border flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing <span className="font-medium">1</span> to{" "}
            <span className="font-medium">10</span> of{" "}
            <span className="font-medium">120</span> results
          </div>
          <div className="flex items-center space-x-2">
            <button
              className="p-1.5 rounded-lg border border-border hover:bg-accent/50 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              className="p-1.5 rounded-lg border border-border hover:bg-accent/50"
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
