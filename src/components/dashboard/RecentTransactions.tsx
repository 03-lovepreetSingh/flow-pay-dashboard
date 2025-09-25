"use client";
import React from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
} from "lucide-react";
interface Transaction {
  id: string;
  customer: string;
  amount: string;
  method: string;
  status: "success" | "pending" | "failed" | "refunded";
  date: string;
}
interface RecentTransactionsProps {
  transactions: Transaction[];
}
export function RecentTransactions({ transactions }: RecentTransactionsProps) {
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
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      <div className="p-5 border-b border-border">
        <h3 className="font-medium">Recent Transactions</h3>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-border">
        <button className="text-sm text-primary hover:underline">
          View all transactions
        </button>
      </div>
    </div>
  );
}
