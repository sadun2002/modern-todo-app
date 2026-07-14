"use client";

import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { User, Palette, Globe, Bell, Keyboard, Shield, Moon, Sun, Monitor, Smartphone, KeyRound, Fingerprint } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "general", label: "General", icon: Globe },
    { id: "shortcuts", label: "Shortcuts", icon: Keyboard },
    { id: "security", label: "Security", icon: Shield },
  ];

  const themes = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ];

  const shortcuts = [
    { keys: ["⌘", "K"], description: "Open command palette" },
    { keys: ["C"], description: "Create new task" },
    { keys: ["/"], description: "Search" },
    { keys: ["V", "L"], description: "Switch to list view" },
    { keys: ["V", "K"], description: "Switch to kanban view" },
    { keys: ["esc"], description: "Close dialogs" },
  ];

  return (
    <div className="min-h-screen">
      <Header title="Settings" description="Manage your preferences" />
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar Tabs */}
          <div className="md:w-56 flex-shrink-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                    activeTab === tab.id
                      ? "bg-[hsl(var(--primary))] text-white"
                      : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--accent))]"
                  )}
                >
                  <tab.icon size={18} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
                  <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">Profile</h3>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-white text-2xl font-bold">
                      JD
                    </div>
                    <div>
                      <button className="px-4 py-2 rounded-xl text-sm font-medium gradient-primary text-white hover:opacity-90 transition-opacity">
                        Upload Photo
                      </button>
                      <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">JPG, PNG. Max 2MB</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-[hsl(var(--foreground))] block mb-1">Name</label>
                      <input defaultValue="John Doe" className="w-full px-3 py-2.5 rounded-xl text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] outline-none focus:border-[hsl(var(--ring))] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[hsl(var(--foreground))] block mb-1">Email</label>
                      <input defaultValue="john@example.com" className="w-full px-3 py-2.5 rounded-xl text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] outline-none focus:border-[hsl(var(--ring))] transition-colors" />
                    </div>
                  </div>
                  <button className="mt-4 px-6 py-2.5 rounded-xl text-sm font-medium gradient-primary text-white hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeTab === "appearance" && (
              <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
                <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">Theme</h3>
                <div className="grid grid-cols-3 gap-3">
                  {themes.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => setTheme(t.value)}
                      className={cn(
                        "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                        theme === t.value
                          ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))]/5"
                          : "border-[hsl(var(--border))] hover:border-[hsl(var(--muted-foreground))]"
                      )}
                    >
                      <t.icon size={24} className={theme === t.value ? "text-[hsl(var(--primary))]" : "text-[hsl(var(--muted-foreground))]"} />
                      <span className={cn("text-sm font-medium", theme === t.value ? "text-[hsl(var(--primary))]" : "text-[hsl(var(--foreground))]")}>
                        {t.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] space-y-4">
                <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">Notifications</h3>
                {[
                  { label: "Task reminders", description: "Get notified before a task is due", enabled: true },
                  { label: "Daily summary", description: "Receive a daily email with your tasks", enabled: true },
                  { label: "Weekly report", description: "Weekly productivity report", enabled: false },
                  { label: "Browser notifications", description: "Show desktop push notifications", enabled: true },
                  { label: "Mentions", description: "When someone mentions you in a comment", enabled: true },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3 border-b border-[hsl(var(--border))] last:border-0">
                    <div>
                      <p className="text-sm font-medium text-[hsl(var(--foreground))]">{item.label}</p>
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">{item.description}</p>
                    </div>
                    <button className={cn(
                      "w-11 h-6 rounded-full transition-colors relative",
                      item.enabled ? "bg-[hsl(var(--primary))]" : "bg-[hsl(var(--accent))]"
                    )}>
                      <div className={cn(
                        "w-5 h-5 rounded-full bg-white shadow-sm absolute top-0.5 transition-transform",
                        item.enabled ? "translate-x-5" : "translate-x-0.5"
                      )} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "general" && (
              <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] space-y-6">
                <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">General Preferences</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-[hsl(var(--foreground))] block mb-1">Language</label>
                    <select className="w-full px-3 py-2.5 rounded-xl text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] outline-none focus:border-[hsl(var(--ring))] transition-colors appearance-none">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[hsl(var(--foreground))] block mb-1">Timezone</label>
                    <select className="w-full px-3 py-2.5 rounded-xl text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] outline-none focus:border-[hsl(var(--ring))] transition-colors appearance-none">
                      <option>Pacific Time (PT)</option>
                      <option>Eastern Time (ET)</option>
                      <option>Coordinated Universal Time (UTC)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[hsl(var(--foreground))] block mb-1">Date Format</label>
                    <select className="w-full px-3 py-2.5 rounded-xl text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] outline-none focus:border-[hsl(var(--ring))] transition-colors appearance-none">
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>
                <button className="mt-4 px-6 py-2.5 rounded-xl text-sm font-medium gradient-primary text-white hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25">
                  Save Preferences
                </button>
              </div>
            )}

            {activeTab === "shortcuts" && (
              <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">Keyboard Shortcuts</h3>
                  <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[hsl(var(--accent))] text-[hsl(var(--foreground))] hover:opacity-80 transition-opacity">
                    Reset Defaults
                  </button>
                </div>
                
                <div className="space-y-3">
                  {shortcuts.map((shortcut, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 border-b border-[hsl(var(--border))] last:border-0">
                      <span className="text-sm text-[hsl(var(--foreground))]">{shortcut.description}</span>
                      <div className="flex items-center gap-1">
                        {shortcut.keys.map(k => (
                          <kbd key={k} className="px-2 py-1 rounded bg-[hsl(var(--accent))] border border-[hsl(var(--border))] text-xs font-mono text-[hsl(var(--muted-foreground))]">
                            {k}
                          </kbd>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] space-y-4">
                  <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
                    <KeyRound size={18} className="text-[hsl(var(--primary))]" /> 
                    Password
                  </h3>
                  <div>
                    <label className="text-sm font-medium text-[hsl(var(--foreground))] block mb-1">Current Password</label>
                    <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 rounded-xl text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] outline-none focus:border-[hsl(var(--ring))] transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-[hsl(var(--foreground))] block mb-1">New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 rounded-xl text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] outline-none focus:border-[hsl(var(--ring))] transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[hsl(var(--foreground))] block mb-1">Confirm New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 rounded-xl text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] outline-none focus:border-[hsl(var(--ring))] transition-colors" />
                    </div>
                  </div>
                  <button className="mt-2 px-6 py-2.5 rounded-xl text-sm font-medium bg-[hsl(var(--foreground))] text-[hsl(var(--background))] hover:opacity-90 transition-opacity">
                    Update Password
                  </button>
                </div>

                <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] space-y-4">
                  <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
                    <Fingerprint size={18} className="text-[hsl(var(--primary))]" />
                    Two-Factor Authentication
                  </h3>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">
                    Add an extra layer of security to your account by enabling two-factor authentication.
                  </p>
                  <button className="px-6 py-2.5 rounded-xl text-sm font-medium bg-[hsl(var(--accent))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] hover:bg-[hsl(var(--background))] transition-colors">
                    Enable 2FA
                  </button>
                </div>

                <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5 space-y-4">
                  <h3 className="text-lg font-semibold text-red-500 mb-2">Danger Zone</h3>
                  <p className="text-sm text-red-500/80">
                    Once you delete your account, there is no going back. Please be certain.
                  </p>
                  <button className="px-6 py-2.5 rounded-xl text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition-colors">
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
