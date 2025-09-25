import React from "react";
import { Calendar, Clock, CheckCircle, ArrowRightCircle } from "lucide-react";
export default function Payouts() {
  // Mock data
  const payouts = [
    {
      id: "1",
      amount: "$12,450.00",
      status: "scheduled",
      date: "June 1, 2023",
      accountType: "Bank Account",
      accountDetails: "**** 1234",
    },
    {
      id: "2",
      amount: "$8,920.75",
      status: "processing",
      date: "May 25, 2023",
      accountType: "Bank Account",
      accountDetails: "**** 5678",
    },
    {
      id: "3",
      amount: "$15,300.50",
      status: "completed",
      date: "May 18, 2023",
      accountType: "Bank Account",
      accountDetails: "**** 9012",
    },
    {
      id: "4",
      amount: "$6,745.25",
      status: "completed",
      date: "May 11, 2023",
      accountType: "Bank Account",
      accountDetails: "**** 3456",
    },
    {
      id: "5",
      amount: "$10,125.00",
      status: "completed",
      date: "May 4, 2023",
      accountType: "Bank Account",
      accountDetails: "**** 7890",
    },
  ];
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Calendar size={16} className="text-blue-500" />;
      case "processing":
        return <Clock size={16} className="text-amber-500" />;
      case "completed":
        return <CheckCircle size={16} className="text-green-500" />;
      default:
        return null;
    }
  };
  const getStatusText = (status: string) => {
    switch (status) {
      case "scheduled":
        return <span className="text-blue-500">Scheduled</span>;
      case "processing":
        return <span className="text-amber-500">Processing</span>;
      case "completed":
        return <span className="text-green-500">Completed</span>;
      default:
        return null;
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Payouts</h1>
          <p className="text-muted-foreground">
            Manage your payouts and withdrawal schedule.
          </p>
        </div>
        <button className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
          <ArrowRightCircle size={16} />
          <span>Request Payout</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h3 className="font-medium">Available Balance</h3>
          <p className="text-3xl font-bold mt-2">$24,567.89</p>
          <p className="text-sm text-muted-foreground mt-1">
            Updated 10 minutes ago
          </p>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Next automatic payout
            </p>
            <p className="font-medium mt-1">June 1, 2023 (Weekly)</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h3 className="font-medium">Payout Schedule</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Current payout frequency
          </p>
          <p className="font-medium mt-1">Weekly (Every Monday)</p>
          <button className="mt-4 text-sm text-primary hover:underline">
            Change schedule
          </button>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h3 className="font-medium">Payout Method</h3>
          <div className="mt-2 flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/50 rounded-lg flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="14" x="2" y="5" rx="2" />
                <line x1="2" x2="22" y1="10" y2="10" />
              </svg>
            </div>
            <div>
              <p className="font-medium">Bank Account (Primary)</p>
              <p className="text-sm text-muted-foreground">**** 1234</p>
            </div>
          </div>
          <button className="mt-4 text-sm text-primary hover:underline">
            Change method
          </button>
        </div>
      </div>
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="font-medium">Payout History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-accent/30">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  ID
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
                  Account
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout) => (
                <tr
                  key={payout.id}
                  className="border-b border-border hover:bg-accent/20"
                >
                  <td className="py-3 px-4 text-sm">#{payout.id}</td>
                  <td className="py-3 px-4 text-sm font-medium">
                    {payout.amount}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center space-x-1.5">
                      {getStatusIcon(payout.status)}
                      <span>{getStatusText(payout.status)}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {payout.date}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    {payout.accountType}{" "}
                    <span className="text-muted-foreground">
                      {payout.accountDetails}
                    </span>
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
      </div>
    </div>
  );
}
