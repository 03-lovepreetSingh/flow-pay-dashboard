import React from "react";
import {
  Search,
  Filter,
  Download,
  PlusCircle,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
export default function Invoices() {
  // Mock data
  const invoices = [
    {
      id: "INV-001",
      customer: "Acme Corp",
      amount: "$2,500.00",
      status: "paid",
      date: "May 28, 2023",
      dueDate: "June 11, 2023",
    },
    {
      id: "INV-002",
      customer: "Globex Inc",
      amount: "$1,750.00",
      status: "pending",
      date: "May 25, 2023",
      dueDate: "June 8, 2023",
    },
    {
      id: "INV-003",
      customer: "Stark Industries",
      amount: "$3,200.00",
      status: "paid",
      date: "May 20, 2023",
      dueDate: "June 3, 2023",
    },
    {
      id: "INV-004",
      customer: "Wayne Enterprises",
      amount: "$4,500.00",
      status: "overdue",
      date: "May 15, 2023",
      dueDate: "May 29, 2023",
    },
    {
      id: "INV-005",
      customer: "Oscorp",
      amount: "$1,800.00",
      status: "paid",
      date: "May 10, 2023",
      dueDate: "May 24, 2023",
    },
  ];
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <CheckCircle size={16} className="text-green-500" />;
      case "pending":
        return <Clock size={16} className="text-amber-500" />;
      case "overdue":
        return <AlertCircle size={16} className="text-red-500" />;
      default:
        return null;
    }
  };
  const getStatusText = (status: string) => {
    switch (status) {
      case "paid":
        return <span className="text-green-500">Paid</span>;
      case "pending":
        return <span className="text-amber-500">Pending</span>;
      case "overdue":
        return <span className="text-red-500">Overdue</span>;
      default:
        return null;
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Invoices</h1>
          <p className="text-muted-foreground">
            Create and manage invoices for your customers.
          </p>
        </div>
        <button className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
          <PlusCircle size={16} />
          <span>Create Invoice</span>
        </button>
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
              placeholder="Search invoices..."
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
                  Invoice ID
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Customer
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Due Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-border hover:bg-accent/20"
                >
                  <td className="py-3 px-4 text-sm">{invoice.id}</td>
                  <td className="py-3 px-4 text-sm">{invoice.customer}</td>
                  <td className="py-3 px-4 text-sm font-medium">
                    {invoice.amount}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center space-x-1.5">
                      {getStatusIcon(invoice.status)}
                      <span>{getStatusText(invoice.status)}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {invoice.date}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {invoice.dueDate}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center space-x-3">
                      <button className="text-primary hover:underline">
                        View
                      </button>
                      <button className="text-primary hover:underline">
                        Download
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
