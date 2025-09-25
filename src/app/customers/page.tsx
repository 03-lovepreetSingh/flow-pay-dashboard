import React from "react";
import { Search, Filter, PlusCircle, User } from "lucide-react";
export default function Customers() {
  // Mock data
  const customers = [
    {
      id: "C001",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      totalSpent: "$4,250.00",
      transactions: 12,
      lastTransaction: "May 28, 2023",
    },
    {
      id: "C002",
      name: "Michael Chen",
      email: "michael@example.com",
      totalSpent: "$2,890.50",
      transactions: 8,
      lastTransaction: "May 25, 2023",
    },
    {
      id: "C003",
      name: "Emma Wilson",
      email: "emma@example.com",
      totalSpent: "$6,400.00",
      transactions: 15,
      lastTransaction: "May 22, 2023",
    },
    {
      id: "C004",
      name: "James Rodriguez",
      email: "james@example.com",
      totalSpent: "$1,150.75",
      transactions: 5,
      lastTransaction: "May 20, 2023",
    },
    {
      id: "C005",
      name: "Olivia Smith",
      email: "olivia@example.com",
      totalSpent: "$3,749.99",
      transactions: 10,
      lastTransaction: "May 18, 2023",
    },
  ];
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-muted-foreground">
            Manage your customer database and payment history.
          </p>
        </div>
        <button className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
          <PlusCircle size={16} />
          <span>Add Customer</span>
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
              placeholder="Search customers..."
              className="w-full pl-10 pr-4 py-1.5 rounded-lg bg-accent/50 border border-border focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex space-x-3">
            <button className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-border hover:bg-accent/50">
              <Filter size={16} />
              <span>Filter</span>
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-accent/30">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  ID
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Customer
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Email
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Total Spent
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Transactions
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Last Transaction
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-b border-border hover:bg-accent/20"
                >
                  <td className="py-3 px-4 text-sm">{customer.id}</td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <User size={14} />
                      </div>
                      <span>{customer.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">{customer.email}</td>
                  <td className="py-3 px-4 text-sm font-medium">
                    {customer.totalSpent}
                  </td>
                  <td className="py-3 px-4 text-sm">{customer.transactions}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {customer.lastTransaction}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center space-x-3">
                      <button className="text-primary hover:underline">
                        View
                      </button>
                      <button className="text-primary hover:underline">
                        Edit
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
