// @ts-nocheck
import React, { useState } from "react";
/// <reference types="react" />

type UserRole = "Admin" | "Analyst" | "Viewer";
type User = { id: number; name: string; email: string; role: UserRole };
type Permission = { name: string; roles: UserRole[] };
type AuditLog = { timestamp: string; action: string; user: string };
type ApiKey = { id: number; key: string; created: string };

// Mock Data
const mockUsers: User[] = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Analyst" },
  { id: 3, name: "Sam Lee", email: "sam@example.com", role: "Viewer" },
];

const roles: UserRole[] = ["Admin", "Analyst", "Viewer"];

const mockPermissions: Permission[] = [
  { name: "View Analytics", roles: ["Admin", "Analyst", "Viewer"] },
  { name: "Manage Accounts", roles: ["Admin"] },
  { name: "Manage Settings", roles: ["Admin", "Analyst"] },
];

const mockAuditLogs: AuditLog[] = [
  { timestamp: "2025-09-25 10:12", action: "User John connected Twitter account", user: "John Doe" },
  { timestamp: "2025-09-24 16:45", action: "Settings updated", user: "Jane Smith" },
  { timestamp: "2025-09-23 09:30", action: "User Sam invited Jane", user: "Sam Lee" },
];

const plans = ["Free", "Pro", "Enterprise"];

const mockApiKeys: ApiKey[] = [
  { id: 1, key: "sk-1234-ABCD", created: "2025-08-01" },
  { id: 2, key: "sk-5678-EFGH", created: "2025-09-01" },
];

const languages = ["English", "Spanish", "French", "German"];

const exportOptions = ["CSV", "PDF", "Excel"];

const refreshIntervals = ["15min", "30min", "1h", "24h"];


const SystemSettings = () => {
  // User Management State
  const [users, setUsers] = useState(mockUsers);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "Viewer" });

  // Permissions State
  const [userRoles, setUserRoles] = useState(
    Object.fromEntries(users.map((u) => [u.id, u.role]))
  );

  // Plan State
  const [currentPlan, setCurrentPlan] = useState("Pro");

  // Preferences State
  const [refreshInterval, setRefreshInterval] = useState("30min");
  const [selectedExports, setSelectedExports] = useState(["CSV"]);
  const [language, setLanguage] = useState("English");

  // Security State
  const [twoFA, setTwoFA] = useState(false);
  const [apiKeys, setApiKeys] = useState(mockApiKeys);

  // Handlers
  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) return;
    const id = users.length ? Math.max(...users.map((u: User) => u.id)) + 1 : 1;
    setUsers([...users, { ...newUser, id }]);
    setUserRoles({ ...userRoles, [id]: newUser.role });
    setNewUser({ name: "", email: "", role: "Viewer" });
  };

  const handleRemoveUser = (id: number) => {
    setUsers(users.filter((u: User) => u.id !== id));
    const { [id]: _, ...rest } = userRoles;
    setUserRoles(rest);
  };

  const handleRoleChange = (id: number, role: UserRole) => {
    setUserRoles({ ...userRoles, [id]: role });
    setUsers(users.map((u: User) => (u.id === id ? { ...u, role } : u)));
  };

  const handleExportToggle = (option: string) => {
    setSelectedExports((prev: string[]) =>
      prev.includes(option)
        ? prev.filter((o: string) => o !== option)
        : [...prev, option]
    );
  };

  const handleRegenerateKey = (id: number) => {
    setApiKeys(apiKeys.map((k: ApiKey) => (k.id === id ? { ...k, key: `sk-${Math.random().toString(36).slice(2, 10).toUpperCase()}` } : k)));
  };

  const handleDeleteKey = (id: number) => {
    setApiKeys(apiKeys.filter((k: ApiKey) => k.id !== id));
  };

  // UI
  return (
    <div className="p-6 space-y-8 max-w-5xl mx-auto">
      {/* User Management */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">User Management</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="py-2 px-3 text-left">Name</th>
                <th className="py-2 px-3 text-left">Email</th>
                <th className="py-2 px-3 text-left">Role</th>
                <th className="py-2 px-3"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user: User) => (
                <tr key={user.id} className="border-b">
                  <td className="py-2 px-3">{user.name}</td>
                  <td className="py-2 px-3">{user.email}</td>
                  <td className="py-2 px-3">
                    <select
                      className="border rounded px-2 py-1"
                      value={userRoles[user.id]}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    >
                      {roles.map((role) => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2 px-3">
                    <button
                      className="text-red-500 hover:underline"
                      onClick={() => handleRemoveUser(user.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              <tr>
                <td className="py-2 px-3">
                  <input
                    className="border rounded px-2 py-1 w-full"
                    placeholder="Name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  />
                </td>
                <td className="py-2 px-3">
                  <input
                    className="border rounded px-2 py-1 w-full"
                    placeholder="Email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  />
                </td>
                <td className="py-2 px-3">
                  <select
                    className="border rounded px-2 py-1"
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  >
                    {roles.map((role: UserRole) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </td>
                <td className="py-2 px-3">
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    onClick={handleAddUser}
                  >
                    Add
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Team & Permissions */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Team & Permissions</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="py-2 px-3 text-left">Permission</th>
                {roles.map((role) => (
                  <th key={role} className="py-2 px-3 text-center">{role}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockPermissions.map((perm: Permission) => (
                <tr key={perm.name} className="border-b">
                  <td className="py-2 px-3">{perm.name}</td>
                  {roles.map((role: UserRole) => (
                    <td key={role} className="py-2 px-3 text-center">
                      {perm.roles.includes(role) ? (
                        <span className="inline-block w-4 h-4 bg-green-400 rounded-full"></span>
                      ) : (
                        <span className="inline-block w-4 h-4 bg-gray-200 rounded-full"></span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Audit Logs */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Audit Logs</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="py-2 px-3 text-left">Timestamp</th>
                <th className="py-2 px-3 text-left">Action</th>
                <th className="py-2 px-3 text-left">User</th>
              </tr>
            </thead>
            <tbody>
              {mockAuditLogs.map((log: AuditLog, idx: number) => (
                <tr key={idx} className="border-b">
                  <td className="py-2 px-3">{log.timestamp}</td>
                  <td className="py-2 px-3">{log.action}</td>
                  <td className="py-2 px-3">{log.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Plan & Billing Info */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Plan & Billing Info</h2>
        <div className="flex items-center gap-6 flex-wrap">
          <div>
            <span className="font-medium">Current Plan:</span> {currentPlan}
          </div>
          <div className="space-x-2">
            {plans.filter((p) => p !== currentPlan).map((plan: string) => (
              <button
                key={plan}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                onClick={() => setCurrentPlan(plan)}
              >
                {plan === "Free" ? "Downgrade" : "Upgrade"} to {plan}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* System Preferences */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">System Preferences</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block font-medium mb-1">Data Refresh Interval</label>
            <select
              className="border rounded px-2 py-1 w-full"
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(e.target.value)}
            >
              {refreshIntervals.map((interval: string) => (
                <option key={interval} value={interval}>{interval}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-medium mb-1">Export Options</label>
            <div className="flex flex-col gap-1">
              {exportOptions.map((option: string) => (
                <label key={option} className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedExports.includes(option)}
                    onChange={() => handleExportToggle(option)}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block font-medium mb-1">Language</label>
            <select
              className="border rounded px-2 py-1 w-full"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {languages.map((lang: string) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Security Settings */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Security Settings</h2>
        <div className="mb-6">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={twoFA}
              onChange={() => setTwoFA((v) => !v)}
            />
            Enable Two-Factor Authentication (mock)
          </label>
        </div>
        <div>
          <h3 className="font-medium mb-2">API Keys</h3>
          <table className="min-w-full text-sm mb-2">
            <thead>
              <tr className="bg-gray-50">
                <th className="py-2 px-3 text-left">Key</th>
                <th className="py-2 px-3 text-left">Created</th>
                <th className="py-2 px-3"></th>
              </tr>
            </thead>
            <tbody>
              {apiKeys.map((k: ApiKey) => (
                <tr key={k.id} className="border-b">
                  <td className="py-2 px-3 font-mono">{k.key}</td>
                  <td className="py-2 px-3">{k.created}</td>
                  <td className="py-2 px-3 space-x-2">
                    <button
                      className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                      onClick={() => handleRegenerateKey(k.id)}
                    >
                      Regenerate
                    </button>
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      onClick={() => handleDeleteKey(k.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default SystemSettings;
