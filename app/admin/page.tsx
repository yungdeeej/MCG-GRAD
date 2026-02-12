'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Users,
  DollarSign,
  CheckCircle2,
  UserCheck,
  UserPlus,
  Download,
  Filter,
  LogIn,
} from 'lucide-react';
import Button from '@/components/ui/Button';

interface Registration {
  id: string;
  first_name: string;
  last_name: string;
  student_id: string;
  email: string;
  phone: string;
  program_name: string;
  completion_date: string;
  guest_tickets: number;
  total_amount: number;
  payment_status: string;
  created_at: string;
}

interface Stats {
  total: number;
  paid: number;
  revenue: number;
  graduates: number;
  guests: number;
}

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const fetchData = useCallback(async (pwd: string, status: string) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/admin/registrations?status=${status}`,
        {
          headers: { Authorization: `Bearer ${pwd}` },
        }
      );
      if (res.status === 401) {
        setAuthenticated(false);
        setAuthError('Invalid password');
        return;
      }
      const data = await res.json();
      setRegistrations(data.registrations);
      setStats(data.stats);
    } catch {
      // error fetching
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/registrations?status=all', {
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.status === 401) {
        setAuthError('Invalid password');
        setLoading(false);
        return;
      }
      const data = await res.json();
      setAuthenticated(true);
      setRegistrations(data.registrations);
      setStats(data.stats);
    } catch {
      setAuthError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      fetchData(password, statusFilter);
    }
  }, [statusFilter, authenticated, password, fetchData]);

  const exportCsv = async () => {
    const res = await fetch(
      `/api/admin/registrations?status=${statusFilter}&format=csv`,
      {
        headers: { Authorization: `Bearer ${password}` },
      }
    );
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'registrations.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-mcg-off-white flex items-center justify-center px-4">
        <div className="bg-white rounded-card shadow-md p-8 w-full max-w-sm">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-mcg-orange-light mb-4">
              <LogIn size={24} className="text-mcg-orange" />
            </div>
            <h1 className="font-heading text-xl font-600 text-mcg-dark">
              Admin Dashboard
            </h1>
            <p className="text-sm text-mcg-gray mt-1 font-body">
              Enter your password to continue
            </p>
          </div>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full h-12 px-4 border border-mcg-border-dark rounded-lg font-body mb-4 focus:outline-none focus:ring-2 focus:ring-mcg-orange"
            />
            {authError && (
              <p className="text-sm text-mcg-error mb-4">{authError}</p>
            )}
            <Button type="submit" className="w-full" loading={loading}>
              Sign In
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mcg-off-white">
      {/* Top bar */}
      <div className="bg-mcg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="font-heading text-lg font-600">
            MCG Graduation Admin
          </h1>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setAuthenticated(false);
              setPassword('');
            }}
            className="!text-white !border-white/30 hover:!bg-white/10"
          >
            Sign Out
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPIs */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {[
              {
                label: 'Total Registrations',
                value: stats.total,
                icon: Users,
                color: 'text-mcg-charcoal',
              },
              {
                label: 'Total Paid',
                value: stats.paid,
                icon: CheckCircle2,
                color: 'text-mcg-teal',
              },
              {
                label: 'Total Revenue',
                value: `$${stats.revenue.toFixed(2)}`,
                icon: DollarSign,
                color: 'text-mcg-orange',
              },
              {
                label: 'Total Graduates',
                value: stats.graduates,
                icon: UserCheck,
                color: 'text-mcg-teal',
              },
              {
                label: 'Total Guests',
                value: stats.guests,
                icon: UserPlus,
                color: 'text-mcg-charcoal',
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white rounded-card border border-mcg-border p-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <kpi.icon size={18} className={kpi.color} />
                  <span className="text-xs text-mcg-gray font-body">
                    {kpi.label}
                  </span>
                </div>
                <p className={`text-2xl font-heading font-700 ${kpi.color}`}>
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Filter + Export */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Filter size={18} className="text-mcg-gray" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 px-3 border border-mcg-border-dark rounded-lg font-body text-sm text-mcg-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-mcg-orange"
            >
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          <Button variant="secondary" size="sm" onClick={exportCsv}>
            <Download size={16} className="mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-card border border-mcg-border overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="border-b border-mcg-border bg-mcg-light-gray">
                <th className="text-left px-4 py-3 font-600 text-mcg-charcoal">
                  Name
                </th>
                <th className="text-left px-4 py-3 font-600 text-mcg-charcoal">
                  Student ID
                </th>
                <th className="text-left px-4 py-3 font-600 text-mcg-charcoal hidden md:table-cell">
                  Program
                </th>
                <th className="text-center px-4 py-3 font-600 text-mcg-charcoal">
                  Guests
                </th>
                <th className="text-right px-4 py-3 font-600 text-mcg-charcoal">
                  Total
                </th>
                <th className="text-center px-4 py-3 font-600 text-mcg-charcoal">
                  Status
                </th>
                <th className="text-left px-4 py-3 font-600 text-mcg-charcoal hidden lg:table-cell">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-mcg-gray">
                    Loading...
                  </td>
                </tr>
              )}
              {!loading && registrations.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-mcg-gray">
                    No registrations found
                  </td>
                </tr>
              )}
              {!loading &&
                registrations.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-mcg-border last:border-b-0 hover:bg-mcg-off-white transition-colors"
                  >
                    <td className="px-4 py-3 text-mcg-dark font-500">
                      {r.first_name} {r.last_name}
                    </td>
                    <td className="px-4 py-3 text-mcg-charcoal">
                      {r.student_id}
                    </td>
                    <td className="px-4 py-3 text-mcg-charcoal hidden md:table-cell">
                      {r.program_name}
                    </td>
                    <td className="px-4 py-3 text-center text-mcg-charcoal">
                      {r.guest_tickets}
                    </td>
                    <td className="px-4 py-3 text-right text-mcg-dark font-600">
                      ${r.total_amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-xs font-500 ${
                          r.payment_status === 'paid'
                            ? 'bg-mcg-teal-light text-mcg-teal'
                            : 'bg-mcg-orange-light text-mcg-orange'
                        }`}
                      >
                        {r.payment_status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-mcg-gray text-xs hidden lg:table-cell">
                      {r.created_at
                        ? new Date(r.created_at).toLocaleDateString()
                        : ''}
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
