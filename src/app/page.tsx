export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold">$45,231.89</p>
          <p className="text-sm text-muted-foreground mt-1">
            +20.1% from last month
          </p>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold mb-2">Transactions</h3>
          <p className="text-3xl font-bold">1,234</p>
          <p className="text-sm text-muted-foreground mt-1">
            +12.5% from last month
          </p>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold mb-2">Active Customers</h3>
          <p className="text-3xl font-bold">892</p>
          <p className="text-sm text-muted-foreground mt-1">
            +5.2% from last month
          </p>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold mb-2">Success Rate</h3>
          <p className="text-3xl font-bold">98.7%</p>
          <p className="text-sm text-muted-foreground mt-1">
            +0.3% from last month
          </p>
        </div>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-semibold">JD</span>
              </div>
              <div>
                <p className="font-medium">John Doe</p>
                <p className="text-sm text-muted-foreground">
                  Payment received
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-green-600">+$1,200.00</p>
              <p className="text-sm text-muted-foreground">2 hours ago</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold">AS</span>
              </div>
              <div>
                <p className="font-medium">Alice Smith</p>
                <p className="text-sm text-muted-foreground">Payout sent</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-red-600">-$856.50</p>
              <p className="text-sm text-muted-foreground">5 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
