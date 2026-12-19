import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, LogOut, ShieldCheck, Trash2, UserPlus, X } from 'lucide-react';
import {
  clearAdminSession,
  createAdminAccount,
  deleteAdminAccount,
  getSavedAdminSession,
  getStorageMode,
  subscribeAdminAccounts,
  toggleBlockedDate,
  verifyAdminLogin,
  type StorageMode,
} from '../lib/store';
import { toDateKey } from '../lib/format';
import type { AdminAccountRecord } from '../types';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  blockedDates: Set<string>;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function AdminModal({ open, onClose, blockedDates }: AdminModalProps) {
  const [sessionUser, setSessionUser] = useState<string | null>(() => getSavedAdminSession());
  const [storageMode] = useState<StorageMode>(() => getStorageMode());

  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);
  const todayKey = useMemo(() => toDateKey(today), [today]);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [togglingKey, setTogglingKey] = useState<string | null>(null);

  const [accounts, setAccounts] = useState<AdminAccountRecord[]>([]);
  const [newUser, setNewUser] = useState('');
  const [newPass, setNewPass] = useState('');
  const [removingUser, setRemovingUser] = useState<string | null>(null);
  const [accountMsg, setAccountMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !sessionUser) return;
    return subscribeAdminAccounts(setAccounts);
  }, [open, sessionUser]);

  const monthName = useMemo(
    () => new Date(viewYear, viewMonth, 1).toLocaleDateString('en-IN', { month: 'long' }),
    [viewYear, viewMonth]
  );

  const cells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const list: Array<{ key: string; day: number | null; isPast: boolean }> = [];
    for (let i = 0; i < firstDay; i += 1) {
      list.push({ key: `e-${i}`, day: null, isPast: false });
    }
    for (let d = 1; d <= totalDays; d += 1) {
      const dateObj = new Date(viewYear, viewMonth, d);
      list.push({
        key: toDateKey(dateObj),
        day: d,
        isPast: dateObj.getTime() < today.getTime(),
      });
    }
    return list;
  }, [viewYear, viewMonth, today]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginBusy(true);
    setLoginError('');
    const result = await verifyAdminLogin(loginUser, loginPass);
    setLoginBusy(false);
    if (!result.ok || !result.normalizedUsername) {
      setLoginError(result.error ?? 'Wrong username or password.');
      return;
    }
    setSessionUser(result.normalizedUsername);
    setLoginUser('');
    setLoginPass('');
  };

  const handleLogout = () => {
    clearAdminSession();
    setSessionUser(null);
    setLoginError('');
    setAccountMsg(null);
  };

  const handleToggleDate = async (dateKey: string) => {
    setTogglingKey(dateKey);
    await toggleBlockedDate(dateKey, blockedDates.has(dateKey));
    setTogglingKey(null);
  };

  const handleAddAccount = async (e: FormEvent) => {
    e.preventDefault();
    setAccountMsg(null);
    const result = await createAdminAccount(newUser, newPass);
    if (!result.ok) {
      setAccountMsg({ type: 'err', text: result.error ?? 'Could not create account.' });
      return;
    }
    setNewUser('');
    setNewPass('');
    setAccountMsg({ type: 'ok', text: 'Account added.' });
  };

  const handleRemoveAccount = async (username: string) => {
    if (!sessionUser) return;
    setAccountMsg(null);
    setRemovingUser(username);
    const result = await deleteAdminAccount(username, sessionUser);
    setRemovingUser(null);
    if (!result.ok) {
      setAccountMsg({ type: 'err', text: result.error ?? 'Could not remove account.' });
      return;
    }
    setAccountMsg({ type: 'ok', text: `Removed "${username}".` });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Admin Panel"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#23201B]/45 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="phone-calendar-sheet relative max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-[2rem] p-6 sm:p-7"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#EAE2D6] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EEE7] text-[#4F5B4B]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-medium text-[#23201B]">
                    {sessionUser ? 'Admin Panel' : 'Admin Login'}
                  </h2>
                  {sessionUser ? (
                    <p className="text-xs text-[#635A4F]">
                      Signed in as <span className="font-semibold text-[#23201B]">{sessionUser}</span>
                    </p>
                  ) : (
                    <p className="text-xs text-[#635A4F]">Manage booked dates & admin accounts</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {sessionUser && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="glass-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D8CFC1] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#635A4F] hover:border-[#4F5B4B] hover:text-[#23201B]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Logout</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close admin panel"
                  className="glass-btn flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F2] text-[#23201B] hover:bg-[#EFE9E1]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {!sessionUser ? (
              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="admin-username" className="mb-1.5 block text-sm font-medium text-[#23201B]">
                    Username
                  </label>
                  <input
                    id="admin-username"
                    type="text"
                    autoComplete="username"
                    value={loginUser}
                    onChange={(e) => setLoginUser(e.target.value)}
                    placeholder="Enter username"
                    className="min-h-[48px] w-full rounded-2xl border border-[#D8CFC1] bg-[#FAF7F2] px-4 py-3 text-sm text-[#23201B] placeholder-[#9B9082] focus:border-[#4F5B4B] focus:bg-[#FFFDF9] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium text-[#23201B]">
                    Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="Enter password"
                    className="min-h-[48px] w-full rounded-2xl border border-[#D8CFC1] bg-[#FAF7F2] px-4 py-3 text-sm text-[#23201B] placeholder-[#9B9082] focus:border-[#4F5B4B] focus:bg-[#FFFDF9] focus:outline-none"
                  />
                </div>

                {loginError && <p className="text-xs font-medium text-[#8C3B36]">{loginError}</p>}

                <button
                  type="submit"
                  disabled={loginBusy}
                  className="glass-btn inline-flex min-h-[50px] w-full items-center justify-center rounded-full border border-[#4F5B4B] bg-[#4F5B4B] px-6 py-3 text-sm font-semibold text-[#FFFDF9] hover:bg-[#3C4639] disabled:opacity-60"
                >
                  {loginBusy ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            ) : (
              <div className="mt-5 space-y-6">
                {storageMode === 'local' && (
                  <p className="rounded-2xl border border-[#D8CFC1] bg-[#FAF7F2] px-4 py-2.5 text-xs text-[#635A4F]">
                    Firebase config placeholder active — saving locally in this browser. Add your Firebase keys in{' '}
                    <code className="font-semibold text-[#23201B]">src/config/siteConfig.ts</code> to sync across all visitors.
                  </p>
                )}

                {/* (a) Pastel phone-style Admin Calendar */}
                <div className="rounded-3xl border border-[#EAE2D6] bg-[#FCF9F4] p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const prev = new Date(viewYear, viewMonth - 1, 1);
                        setViewYear(prev.getFullYear());
                        setViewMonth(prev.getMonth());
                      }}
                      aria-label="Previous month"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9] text-[#23201B] shadow-sm hover:bg-[#EFE9E1]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="text-center">
                      <p className="text-[11px] font-medium text-[#8A7E70]">{viewYear}</p>
                      <h3 className="font-display text-xl font-semibold text-[#23201B]">{monthName}</h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const next = new Date(viewYear, viewMonth + 1, 1);
                        setViewYear(next.getFullYear());
                        setViewMonth(next.getMonth());
                      }}
                      aria-label="Next month"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9] text-[#23201B] shadow-sm hover:bg-[#EFE9E1]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="mb-3 text-center text-xs text-[#635A4F]">
                    Tap any date to toggle <span className="font-semibold text-[#8C3B36]">Booked</span> /{' '}
                    <span className="font-semibold text-[#2B593A]">Available</span> ({blockedDates.size} blocked).
                  </p>

                  <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#8A7E70]">
                    {WEEKDAYS.map((w, i) => (
                      <span key={`${w}-${i}`}>{w}</span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1.5">
                    {cells.map((cell) => {
                      if (cell.day === null) {
                        return <div key={cell.key} className="h-10" />;
                      }
                      const isToday = cell.key === todayKey;
                      const isBlocked = blockedDates.has(cell.key);
                      const isBusy = togglingKey === cell.key;
                      if (cell.isPast) {
                        return (
                          <div
                            key={cell.key}
                            className="mx-auto flex h-10 w-10 items-center justify-center rounded-full text-xs text-[#C2B9AD] tabular-nums"
                          >
                            {cell.day}
                          </div>
                        );
                      }
                      return (
                        <button
                          key={cell.key}
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggleDate(cell.key)}
                          aria-label={`${cell.key} ${isBlocked ? 'blocked, tap to unblock' : 'available, tap to block'}`}
                          className={`mx-auto flex h-10 w-10 flex-col items-center justify-center gap-0.5 rounded-full text-xs font-medium tabular-nums transition-all active:scale-95 ${
                            isBlocked
                              ? 'bg-[#F5DFDD] text-[#8C3B36] hover:bg-[#EBCBC7]'
                              : 'bg-[#E3EFE6] text-[#2B593A] hover:bg-[#D2E5D7]'
                          } ${isToday ? 'ring-2 ring-[#23201B] ring-offset-1 ring-offset-[#FCF9F4]' : ''}`}
                        >
                          <span className="leading-none">{cell.day}</span>
                          <span
                            aria-hidden="true"
                            className={`h-1 w-1 rounded-full ${isBlocked ? 'bg-[#B8655F]' : 'bg-[#588F6A]'}`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* (b) Add & Remove Admin Accounts */}
                <div className="border-t border-[#EAE2D6] pt-5">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#23201B]">
                    <UserPlus className="h-4 w-4 text-[#4F5B4B]" aria-hidden="true" />
                    <span>Manage Admin Accounts</span>
                  </h3>

                  <form onSubmit={handleAddAccount} className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                    <input
                      type="text"
                      value={newUser}
                      onChange={(e) => setNewUser(e.target.value)}
                      placeholder="New username"
                      className="min-h-[44px] rounded-xl border border-[#D8CFC1] bg-[#FAF7F2] px-3.5 py-2 text-sm text-[#23201B] placeholder-[#9B9082] focus:border-[#4F5B4B] focus:bg-[#FFFDF9] focus:outline-none sm:col-span-5"
                    />
                    <input
                      type="password"
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                      placeholder="Password"
                      className="min-h-[44px] rounded-xl border border-[#D8CFC1] bg-[#FAF7F2] px-3.5 py-2 text-sm text-[#23201B] placeholder-[#9B9082] focus:border-[#4F5B4B] focus:bg-[#FFFDF9] focus:outline-none sm:col-span-4"
                    />
                    <button
                      type="submit"
                      className="glass-btn min-h-[44px] rounded-xl border border-[#4F5B4B] bg-[#4F5B4B] px-4 py-2 text-sm font-semibold text-[#FFFDF9] hover:bg-[#3C4639] sm:col-span-3"
                    >
                      Add
                    </button>
                  </form>

                  {accountMsg && (
                    <p
                      className={`mt-2 text-xs font-medium ${
                        accountMsg.type === 'ok' ? 'text-[#2B593A]' : 'text-[#8C3B36]'
                      }`}
                    >
                      {accountMsg.text}
                    </p>
                  )}

                  {accounts.length > 0 && (
                    <div className="mt-4">
                      <p className="mb-2 text-xs font-medium text-[#635A4F]">Existing Accounts</p>
                      <ul className="divide-y divide-[#EAE2D6] rounded-2xl border border-[#EAE2D6] bg-[#FCF9F4] px-3.5">
                        {accounts.map((acc) => {
                          const isCurrent =
                            acc.username.toLowerCase() === sessionUser.toLowerCase();
                          const isRemoving = removingUser === acc.username;
                          return (
                            <li
                              key={acc.username}
                              className="flex items-center justify-between gap-3 py-2.5"
                            >
                              <span className="truncate text-sm font-medium text-[#23201B]">
                                {acc.username}
                                {isCurrent && (
                                  <span className="ml-2 text-xs font-normal text-[#635A4F]">
                                    (You)
                                  </span>
                                )}
                              </span>

                              {!isCurrent && (
                                <button
                                  type="button"
                                  disabled={isRemoving}
                                  onClick={() => handleRemoveAccount(acc.username)}
                                  aria-label={`Remove admin account ${acc.username}`}
                                  className="glass-btn inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#DFB8B4] bg-[#F5DFDD] px-3 py-1 text-xs font-semibold text-[#8C3B36] hover:bg-[#EBCBC7] disabled:opacity-50"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{isRemoving ? 'Removing…' : 'Remove'}</span>
                                </button>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
