import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Users, ShieldCheck, Clock, LogOut, ArrowLeft } from 'lucide-react';
import { supabase, Profile } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

type Row = Profile & { isAdmin: boolean };

const formatDate = (iso: string | null) => {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
};

const AdminPage: React.FC = () => {
  const { profile, signOut } = useAuth();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [pRes, aRes] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: false }),
        supabase.from('admin_users').select('id'),
      ]);
      if (pRes.error) {
        setError(pRes.error.message);
        setLoading(false);
        return;
      }
      const adminIds = new Set((aRes.data || []).map((a: { id: string }) => a.id));
      const enriched: Row[] = (pRes.data || []).map((p) => ({
        ...(p as Profile),
        isAdmin: adminIds.has((p as Profile).id),
      }));
      setRows(enriched);
      setLoading(false);
    };
    load();
  }, []);

  const totalUsers = rows.length;
  const totalAdmins = rows.filter((r) => r.isAdmin).length;
  const recent = rows.filter((r) => {
    if (!r.last_sign_in_at) return false;
    return Date.now() - new Date(r.last_sign_in_at).getTime() < 7 * 24 * 60 * 60 * 1000;
  }).length;

  return (
    <div id="admin-page" className="min-h-screen bg-obsidian text-bone">
      <header className="border-b border-bone/10 py-8">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 flex items-center justify-between gap-6 flex-wrap">
              <div>
                <p className="text-lg uppercase tracking-[0.32em] text-copper font-extralight mb-2">
                  Back Office
                </p>
                <h1 className="font-display text-4xl md:text-5xl font-extralight text-bone">
                  Registered users
                </h1>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-lg uppercase tracking-[0.22em] font-extralight text-bone/70 hover:text-copper transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Site
                </Link>
                <button
                  onClick={() => signOut()}
                  className="inline-flex items-center gap-2 text-lg uppercase tracking-[0.22em] font-extralight text-bone/70 hover:text-ember transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="py-12">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 gap-y-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10">
              <p className="text-lg font-extralight text-bone/60 mb-10">
                Signed in as <span className="text-copper">{profile?.email}</span>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <StatCard icon={<Users className="w-5 h-5" />} label="Total users" value={totalUsers} />
                <StatCard icon={<ShieldCheck className="w-5 h-5" />} label="Administrators" value={totalAdmins} />
                <StatCard icon={<Clock className="w-5 h-5" />} label="Active last 7 days" value={recent} />
              </div>

              {error && (
                <div className="mb-8 border border-ember/40 bg-ember/5 px-4 py-3">
                  <p className="text-lg font-extralight text-ember">{error}</p>
                </div>
              )}

              {loading ? (
                <p className="text-lg font-extralight text-bone/60">Loading users…</p>
              ) : (
                <UsersTable rows={rows} />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: number }> = ({ icon, label, value }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    className="border border-bone/10 bg-surface/40 p-6"
  >
    <div className="flex items-center gap-3 text-copper mb-4">
      {icon}
      <span className="text-lg uppercase tracking-[0.22em] font-extralight">{label}</span>
    </div>
    <p className="font-display text-5xl font-extralight text-bone">{value}</p>
  </motion.div>
);

const UsersTable: React.FC<{ rows: Row[] }> = ({ rows }) => {
  if (rows.length === 0) {
    return <p className="text-lg font-extralight text-bone/60">No users yet.</p>;
  }
  return (
    <div className="border border-bone/10 overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-bone/10 bg-surface/30">
            <Th>Name</Th>
            <Th>Email</Th>
            <Th>Joined</Th>
            <Th>Last sign-in</Th>
            <Th>Role</Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-bone/5 hover:bg-surface/20 transition-colors">
              <Td>{r.full_name || <span className="text-bone/40">—</span>}</Td>
              <Td className="text-copper">{r.email}</Td>
              <Td className="text-bone/70">{formatDate(r.created_at)}</Td>
              <Td className="text-bone/70">{formatDate(r.last_sign_in_at)}</Td>
              <Td>
                {r.isAdmin ? (
                  <span className="inline-flex items-center gap-2 text-lg font-extralight text-ember">
                    <ShieldCheck className="w-4 h-4" />
                    Admin
                  </span>
                ) : (
                  <span className="text-lg font-extralight text-bone/60">User</span>
                )}
              </Td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const Th: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <th className="text-lg uppercase tracking-[0.22em] font-extralight text-bone/60 px-5 py-4">{children}</th>
);
const Td: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <td className={`text-lg font-extralight px-5 py-4 ${className}`}>{children}</td>
);

export default AdminPage;
