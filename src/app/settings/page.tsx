"use client";
import React, { useState } from "react";
import { Save, Copy, Eye, EyeOff } from "lucide-react";
export default function Settings() {
  const [showLiveKey, setShowLiveKey] = useState(false);
  const [showTestKey, setShowTestKey] = useState(false);
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your payment gateway settings and preferences.
        </p>
      </div>
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="font-medium">Business Details</h3>
          <p className="text-sm text-muted-foreground">
            Your company information for invoices and receipts.
          </p>
        </div>
        <div className="p-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-1">
                Company Name
              </label>
              <input
                type="text"
                defaultValue="Acme Payments Inc."
                className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Company Email
              </label>
              <input
                type="email"
                defaultValue="billing@acmepay.com"
                className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <input
              type="text"
              defaultValue="123 Payment Street"
              className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-medium mb-1">City</label>
              <input
                type="text"
                defaultValue="San Francisco"
                className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                State / Province
              </label>
              <input
                type="text"
                defaultValue="California"
                className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Postal Code
              </label>
              <input
                type="text"
                defaultValue="94103"
                className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Country</label>
            <select className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary">
              <option>United States</option>
              <option>Canada</option>
              <option>United Kingdom</option>
              <option>Australia</option>
              <option>Germany</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Tax/VAT Number
            </label>
            <input
              type="text"
              defaultValue="US123456789"
              className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="pt-2">
            <button className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
              <Save size={16} />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </div>
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="font-medium">API Keys</h3>
          <p className="text-sm text-muted-foreground">
            Your API keys for integrating with your application.
          </p>
        </div>
        <div className="p-5 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">
              Live API Key
            </label>
            <div className="flex items-center">
              <div className="relative flex-1">
                <input
                  type={showLiveKey ? "text" : "password"}
                  defaultValue="pk_live_51IQwer9823jkASDFasdfJKL"
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary font-mono"
                  readOnly
                />
                <button
                  onClick={() => setShowLiveKey(!showLiveKey)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  {showLiveKey ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <button className="ml-3 p-2 rounded-lg hover:bg-accent/50">
                <Copy size={16} />
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Test API Key
            </label>
            <div className="flex items-center">
              <div className="relative flex-1">
                <input
                  type={showTestKey ? "text" : "password"}
                  defaultValue="pk_test_51IQwer9823jkASDFasdfJKL"
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary font-mono"
                  readOnly
                />
                <button
                  onClick={() => setShowTestKey(!showTestKey)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  {showTestKey ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <button className="ml-3 p-2 rounded-lg hover:bg-accent/50">
                <Copy size={16} />
              </button>
            </div>
          </div>
          <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <p className="text-sm text-amber-800 dark:text-amber-300">
              <strong>Important:</strong> Never share your API keys publicly or
              include them in client-side code.
            </p>
          </div>
          <div>
            <button className="text-primary hover:underline">
              Generate new API keys
            </button>
          </div>
        </div>
      </div>
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="font-medium">Payment Methods</h3>
          <p className="text-sm text-muted-foreground">
            Configure which payment methods you accept.
          </p>
        </div>
        <div className="p-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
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
                  <p className="font-medium">Credit & Debit Cards</p>
                  <p className="text-sm text-muted-foreground">
                    Accept Visa, Mastercard, Amex
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  defaultChecked
                />
                <div className="w-11 h-6 bg-accent/50 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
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
                    <path d="M6 9 V2 H18 V9" />
                    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                    <path d="M6 14h12v8H6z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">UPI</p>
                  <p className="text-sm text-muted-foreground">
                    Accept UPI payments
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  defaultChecked
                />
                <div className="w-11 h-6 bg-accent/50 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="m8 14 2.5 2.5 5-5" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">PayPal</p>
                  <p className="text-sm text-muted-foreground">
                    Accept PayPal payments
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-accent/50 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M7.386 12.508a16.331 16.331 0 0 0 1.592 1.482c1.354 1.215 2.586 1.688 3.02 1.134.434-.554.213-1.67-.66-2.882a16.331 16.331 0 0 0-1.592-1.482" />
                    <path d="M7.386 11.492c.26-.429.683-1.07 1.277-1.695 1.137-1.2 2.245-1.805 2.775-1.305.53.5.126 1.63-.826 2.83-.594.625-1.157 1.089-1.592 1.345" />
                    <path d="M14.734 17.4c-.434.554-1.667.83-3.02-.385a16.33 16.33 0 0 1-1.592-1.482" />
                    <path d="M15.66 9.01c.953 1.212 1.173 2.328.74 2.882-.434.554-1.667.08-3.02-1.135a16.33 16.33 0 0 1-1.592-1.482" />
                    <path d="M14.734 6.6c.53.5 1.64 2.575 0 5.03-1.64 2.454-2.586 1.81-3.02 1.134" />
                    <path d="M12.74 17.794c-.434.554-1.667.83-3.02-.385a16.33 16.33 0 0 1-1.592-1.482" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Cryptocurrency</p>
                  <p className="text-sm text-muted-foreground">
                    Accept Bitcoin, Ethereum, etc.
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-accent/50 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="font-medium">Security</h3>
          <p className="text-sm text-muted-foreground">
            Configure security settings for your account.
          </p>
        </div>
        <div className="p-5 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Two-Factor Authentication (2FA)</p>
              <p className="text-sm text-muted-foreground">
                Add an extra layer of security to your account.
              </p>
            </div>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
              Enable 2FA
            </button>
          </div>
          <div className="border-t border-border pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">IP Restrictions</p>
                <p className="text-sm text-muted-foreground">
                  Limit API access to specific IP addresses.
                </p>
              </div>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                Configure
              </button>
            </div>
          </div>
          <div className="border-t border-border pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Login History</p>
                <p className="text-sm text-muted-foreground">
                  View recent login activity for your account.
                </p>
              </div>
              <button className="px-4 py-2 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                View History
              </button>
            </div>
          </div>
          <div className="border-t border-border pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Password</p>
                <p className="text-sm text-muted-foreground">
                  Change your account password.
                </p>
              </div>
              <button className="px-4 py-2 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
