/* ---------------- Types ---------------- */
export type UserStatus = 'active' | 'invited' | 'suspended';

export const RESOURCES = ['Usuários', 'Projetos', 'Faturamento', 'Configurações'] as const;
export const ACTIONS = ['ver', 'criar', 'editar', 'excluir'] as const;
export type Resource = (typeof RESOURCES)[number];
export type Action = (typeof ACTIONS)[number];
export const permKey = (r: Resource, a: Action) => `${r}:${a}`;
export const ALL_PERMISSIONS = RESOURCES.flatMap((r) => ACTIONS.map((a) => permKey(r, a)));

export interface Role { id: string; name: string; description: string; color: string; permissions: string[]; }
export interface User {
  id: string;
  name: string;
  email: string;
  roleId: string;
  status: UserStatus;
  twoFactor: boolean;
  lastActive: string;
}
export interface Session {
  id: string;
  device: string;
  browser: string;
  location: string;
  ip: string;
  current: boolean;
  lastActive: string;
}
export interface AuditEntry { id: string; actor: string; action: string; at: string; }

interface DB {
  roles: Role[];
  users: User[];
  sessions: Session[];
  audit: AuditEntry[];
  security: { twoFactorEnabled: boolean; backupCodes: string[]; pendingSecret?: string };
}

/* ---------------- Store ---------------- */
const KEY = 'authkit-db';
const uid = (p: string) => p + '_' + Math.random().toString(36).slice(2, 9);
const delay = <T>(v: T, ms = 300) => new Promise<T>((r) => setTimeout(() => r(v), ms));
const hoursAgo = (h: number) => { const d = new Date(); d.setHours(d.getHours() - h); return d.toISOString(); };
const randCode = () => Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
const base32 = () => { const a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'; return Array.from({ length: 16 }, () => a[Math.floor(Math.random() * 32)]).join(''); };

function seed(): DB {
  const roles: Role[] = [
    { id: 'r_admin', name: 'Admin', description: 'Acesso total ao sistema', color: '#e11d48', permissions: [...ALL_PERMISSIONS] },
    { id: 'r_editor', name: 'Editor', description: 'Cria e edita conteúdo', color: '#8b5cf6', permissions: ['Projetos:ver', 'Projetos:criar', 'Projetos:editar', 'Usuários:ver', 'Configurações:ver'] },
    { id: 'r_billing', name: 'Financeiro', description: 'Gerencia faturamento', color: '#0ea5e9', permissions: ['Faturamento:ver', 'Faturamento:editar', 'Usuários:ver'] },
    { id: 'r_viewer', name: 'Visualizador', description: 'Somente leitura', color: '#64748b', permissions: ['Projetos:ver', 'Usuários:ver', 'Faturamento:ver', 'Configurações:ver'] },
  ];

  const people: [string, string, string, UserStatus, boolean, number][] = [
    ['Gabriel', 'gabriel@authkit.app', 'r_admin', 'active', true, 0],
    ['Ana Prado', 'ana.prado@authkit.app', 'r_editor', 'active', true, 2],
    ['Bruno Costa', 'bruno.costa@authkit.app', 'r_editor', 'active', false, 5],
    ['Carla Dias', 'carla.dias@authkit.app', 'r_billing', 'active', true, 9],
    ['Diego Melo', 'diego.melo@authkit.app', 'r_viewer', 'active', false, 26],
    ['Elena Souza', 'elena.souza@authkit.app', 'r_viewer', 'invited', false, 48],
    ['Felipe Lima', 'felipe.lima@authkit.app', 'r_editor', 'suspended', false, 120],
    ['Giovana Reis', 'giovana.reis@authkit.app', 'r_billing', 'active', true, 14],
  ];
  const users: User[] = people.map(([name, email, roleId, status, twoFactor, h]) => ({
    id: uid('usr'), name, email, roleId, status, twoFactor, lastActive: hoursAgo(h),
  }));

  const sessions: Session[] = [
    { id: uid('ses'), device: 'MacBook Pro', browser: 'Chrome 141', location: 'São Paulo, BR', ip: '189.45.12.3', current: true, lastActive: hoursAgo(0) },
    { id: uid('ses'), device: 'iPhone 16', browser: 'Safari', location: 'São Paulo, BR', ip: '189.45.12.3', current: false, lastActive: hoursAgo(6) },
    { id: uid('ses'), device: 'Windows 11', browser: 'Edge', location: 'Campinas, BR', ip: '201.17.88.102', current: false, lastActive: hoursAgo(52) },
  ];

  const audit: AuditEntry[] = [
    { id: uid('aud'), actor: 'Ana Prado', action: 'ativou a autenticação em 2 fatores', at: hoursAgo(2) },
    { id: uid('aud'), actor: 'Gabriel', action: 'alterou o papel de Bruno Costa para Editor', at: hoursAgo(8) },
    { id: uid('aud'), actor: 'Sistema', action: 'convidou elena.souza@authkit.app', at: hoursAgo(48) },
    { id: uid('aud'), actor: 'Gabriel', action: 'suspendeu a conta de Felipe Lima', at: hoursAgo(120) },
    { id: uid('aud'), actor: 'Carla Dias', action: 'fez login de um novo dispositivo', at: hoursAgo(9) },
  ];

  return { roles, users, sessions, audit, security: { twoFactorEnabled: true, backupCodes: Array.from({ length: 6 }, randCode) } };
}

function load(): DB {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch { /* ignore */ }
  const db = seed(); save(db); return db;
}
function save(db: DB) { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* ignore */ } }
let db = load();
const persist = () => save(db);

/* ---------------- API ---------------- */
export interface Session_ { name: string; email: string; }
export type UserView = User & { role: Role };
const hydrate = (u: User): UserView => ({ ...u, role: db.roles.find((r) => r.id === u.roleId)! });

const DEMO = { email: 'gabriel@authkit.app', password: 'demo1234' };

export const api = {
  /* ---- Auth flows ---- */
  async login(email: string, password: string): Promise<{ need2fa: boolean }> {
    if (email.trim().toLowerCase() !== DEMO.email || password !== DEMO.password) {
      throw new Error('E-mail ou senha inválidos.');
    }
    return delay({ need2fa: db.security.twoFactorEnabled }, 450);
  },
  async verify2fa(code: string): Promise<Session_> {
    if (!/^\d{6}$/.test(code.trim())) throw new Error('Código inválido. Use 6 dígitos.');
    db.audit.unshift({ id: uid('aud'), actor: 'Gabriel', action: 'fez login com 2FA', at: new Date().toISOString() });
    persist();
    return delay({ name: 'Gabriel', email: DEMO.email }, 400);
  },
  async register(_dto: { name: string; email: string; password: string }): Promise<{ ok: true }> {
    return delay({ ok: true }, 600);
  },
  async forgotPassword(_email: string): Promise<{ ok: true }> { return delay({ ok: true }, 600); },
  async resetPassword(_token: string, _password: string): Promise<{ ok: true }> { return delay({ ok: true }, 600); },

  /* ---- RBAC admin ---- */
  async getRoles() { return delay(db.roles); },
  async getUsers(search?: string) {
    let rows = db.users.map(hydrate);
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    }
    return delay(rows);
  },
  async setUserRole(id: string, roleId: string) {
    db.users = db.users.map((u) => (u.id === id ? { ...u, roleId } : u));
    persist(); return delay(hydrate(db.users.find((u) => u.id === id)!));
  },
  async setUserStatus(id: string, status: UserStatus) {
    db.users = db.users.map((u) => (u.id === id ? { ...u, status } : u));
    persist(); return delay(hydrate(db.users.find((u) => u.id === id)!));
  },
  async inviteUser(dto: { name: string; email: string; roleId: string }) {
    const u: User = { ...dto, id: uid('usr'), status: 'invited', twoFactor: false, lastActive: new Date().toISOString() };
    db.users.push(u);
    db.audit.unshift({ id: uid('aud'), actor: 'Gabriel', action: `convidou ${dto.email}`, at: new Date().toISOString() });
    persist(); return delay(hydrate(u));
  },
  async deleteUser(id: string) { db.users = db.users.filter((u) => u.id !== id); persist(); return delay(true); },

  async toggleRolePermission(roleId: string, perm: string) {
    db.roles = db.roles.map((r) => {
      if (r.id !== roleId || r.id === 'r_admin') return r;
      const has = r.permissions.includes(perm);
      return { ...r, permissions: has ? r.permissions.filter((p) => p !== perm) : [...r.permissions, perm] };
    });
    persist(); return delay(db.roles.find((r) => r.id === roleId)!);
  },

  /* ---- Sessions & security ---- */
  async getSessions() { return delay(db.sessions); },
  async revokeSession(id: string) { db.sessions = db.sessions.filter((s) => s.id !== id); persist(); return delay(true); },
  async getSecurity() { return delay({ twoFactorEnabled: db.security.twoFactorEnabled, backupCodes: db.security.backupCodes }); },
  async start2faSetup() {
    const secret = base32();
    db.security.pendingSecret = secret; persist();
    const otpauth = `otpauth://totp/AuthKit:${DEMO.email}?secret=${secret}&issuer=AuthKit&algorithm=SHA1&digits=6&period=30`;
    return delay({ secret, otpauth });
  },
  async confirm2fa(code: string) {
    if (!/^\d{6}$/.test(code.trim())) throw new Error('Código inválido. Use os 6 dígitos do app.');
    db.security.twoFactorEnabled = true;
    db.security.backupCodes = Array.from({ length: 6 }, randCode);
    db.security.pendingSecret = undefined;
    db.audit.unshift({ id: uid('aud'), actor: 'Gabriel', action: 'ativou a autenticação em 2 fatores', at: new Date().toISOString() });
    persist(); return delay({ backupCodes: db.security.backupCodes });
  },
  async disable2fa() {
    db.security.twoFactorEnabled = false; persist();
    db.audit.unshift({ id: uid('aud'), actor: 'Gabriel', action: 'desativou a autenticação em 2 fatores', at: new Date().toISOString() });
    return delay(true);
  },
  async regenerateBackupCodes() {
    db.security.backupCodes = Array.from({ length: 6 }, randCode); persist();
    return delay(db.security.backupCodes);
  },
  async changePassword(current: string, next: string) {
    if (current !== DEMO.password) throw new Error('Senha atual incorreta.');
    if (next.length < 8) throw new Error('A nova senha precisa de ao menos 8 caracteres.');
    return delay({ ok: true });
  },

  /* ---- Overview ---- */
  async getAudit() { return delay(db.audit.slice(0, 8)); },
  async getOverview() {
    const users = db.users;
    const active = users.filter((u) => u.status === 'active');
    return delay({
      totalUsers: users.length,
      activeUsers: active.length,
      invited: users.filter((u) => u.status === 'invited').length,
      suspended: users.filter((u) => u.status === 'suspended').length,
      admins: users.filter((u) => u.roleId === 'r_admin').length,
      twoFactorAdoption: active.length ? (active.filter((u) => u.twoFactor).length / active.length) * 100 : 0,
      sessions: db.sessions.length,
      twoFactorEnabled: db.security.twoFactorEnabled,
    });
  },

  reset() { db = seed(); save(db); },
};

export type OverviewData = Awaited<ReturnType<typeof api.getOverview>>;
