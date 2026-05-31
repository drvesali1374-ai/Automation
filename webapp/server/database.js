import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'pantask.json');

const DEFAULT_STORE = {
  users: [],
  tasks: [],
  messages: [],
  letters: [],
  drafts: [],
  contact_groups: [],
  user_priorities: [],
  user_labels: [],
  task_label_map: [],
  notifications: [],
  system_settings: [],
  units: [],
  positions: []
};

let store = null;

const writeStore = () => {
  fs.writeFileSync(DB_PATH, JSON.stringify(store, null, 2), 'utf8');
};

const loadStore = () => {
  if (store) return store;
  if (!fs.existsSync(DB_PATH)) {
    store = { ...DEFAULT_STORE };
    store.users = [
      {
        id: 'admin-001',
        username: 'admin',
        password: 'admin',
        fullName: 'مدیر سیستم',
        personnelCode: '10001',
        gender: 'MALE',
        email: null,
        phone: null,
        position: 'مدیر عامل',
        honorablePosition: null,
        unit: 'مدیریت',
        directManagerId: null,
        profileImage: null,
        profileZoom: 1,
        profilePosX: 0,
        profilePosY: 0,
        role: 'ADMIN',
        isFirstLogin: 0,
        lastVisit: null,
        signatures: JSON.stringify([]),
        createdAt: new Date().toISOString()
      },
      {
        id: 'user-002',
        username: 'user1',
        password: '1234',
        fullName: 'علی احمدی',
        personnelCode: '10002',
        gender: 'MALE',
        email: null,
        phone: null,
        position: 'کارشناس',
        honorablePosition: null,
        unit: 'فنی',
        directManagerId: null,
        profileImage: null,
        profileZoom: 1,
        profilePosX: 0,
        profilePosY: 0,
        role: 'USER',
        isFirstLogin: 1,
        lastVisit: null,
        signatures: JSON.stringify([]),
        createdAt: new Date().toISOString()
      },
      {
        id: 'user-003',
        username: 'user2',
        password: '1234',
        fullName: 'فاطمه محمدی',
        personnelCode: '10003',
        gender: 'FEMALE',
        email: null,
        phone: null,
        position: 'مدیر واحد',
        honorablePosition: null,
        unit: 'بازرگانی',
        directManagerId: null,
        profileImage: null,
        profileZoom: 1,
        profilePosX: 0,
        profilePosY: 0,
        role: 'USER',
        isFirstLogin: 1,
        lastVisit: null,
        signatures: JSON.stringify([]),
        createdAt: new Date().toISOString()
      },
      {
        id: 'user-004',
        username: 'user3',
        password: '1234',
        fullName: 'محمد رضایی',
        personnelCode: '10004',
        gender: 'MALE',
        email: null,
        phone: null,
        position: 'کارشناس',
        honorablePosition: null,
        unit: 'مالی',
        directManagerId: null,
        profileImage: null,
        profileZoom: 1,
        profilePosX: 0,
        profilePosY: 0,
        role: 'USER',
        isFirstLogin: 1,
        lastVisit: null,
        signatures: JSON.stringify([]),
        createdAt: new Date().toISOString()
      }
    ];
    store.units = [
      { name: 'فنی' },
      { name: 'بازرگانی' },
      { name: 'مالی' },
      { name: 'منابع انسانی' },
      { name: 'مدیریت' },
      { name: 'فناوری اطلاعات' }
    ];
    store.positions = [
      { name: 'کارشناس' },
      { name: 'کارشناس ارشد' },
      { name: 'مدیر واحد' },
      { name: 'معاونت' },
      { name: 'مدیر عامل' },
      { name: 'رئیس هیئت مدیره' }
    ];
    store.system_settings = [
      { key: 'appName', value: JSON.stringify('پن‌تسک') },
      { key: 'appLogo', value: JSON.stringify('') },
      { key: 'holidays', value: JSON.stringify([]) },
      { key: 'specialOccasions', value: JSON.stringify([]) },
      { key: 'sampleProfileImages', value: JSON.stringify([]) },
      { key: 'letterheads', value: JSON.stringify([]) }
    ];
    writeStore();
    return store;
  }

  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    store = JSON.parse(raw);
  } catch (error) {
    console.error('❌ Failed to read database JSON, resetting store:', error.message);
    store = { ...DEFAULT_STORE };
    store.system_settings = [
      { key: 'appName', value: JSON.stringify('پن‌تسک') },
      { key: 'appLogo', value: JSON.stringify('') },
      { key: 'holidays', value: JSON.stringify([]) },
      { key: 'specialOccasions', value: JSON.stringify([]) },
      { key: 'sampleProfileImages', value: JSON.stringify([]) },
      { key: 'letterheads', value: JSON.stringify([]) }
    ];
    writeStore();
  }
  return store;
};

const ensureStore = () => {
  if (!store) loadStore();
  return store;
};

const cloneRows = (rows) => rows.map((row) => JSON.parse(JSON.stringify(row)));

const applyOrder = (rows, orderClause) => {
  if (!orderClause) return rows;
  const fields = orderClause.split(',').map((part) => {
    const [col, dir] = part.trim().split(/\s+/);
    return { col, desc: dir?.toUpperCase() === 'DESC' };
  });
  return rows.sort((a, b) => {
    for (const { col, desc } of fields) {
      const av = a[col];
      const bv = b[col];
      if (av === bv) continue;
      if (av == null) return desc ? 1 : -1;
      if (bv == null) return desc ? -1 : 1;
      if (av > bv) return desc ? -1 : 1;
      if (av < bv) return desc ? 1 : -1;
    }
    return 0;
  });
};

const parseColumns = (cols) => cols.split(',').map((col) => col.trim().replace(/['"`]/g, ''));
const parseSetColumns = (setClause) => setClause.split(',').map((item) => item.split('=')[0].trim());

const findRows = (tableName, filterFn) => cloneRows((ensureStore()[tableName] || []).filter(filterFn));

const get = async (sql, params = []) => {
  const rows = await all(sql, params);
  return rows[0] || null;
};

const normalize = (sql) => sql.replace(/\s+/g, ' ').trim();

const all = async (sql, params = []) => {
  const query = normalize(sql);
  const data = ensureStore();

  if (/^SELECT \* FROM users$/i.test(query)) {
    return cloneRows(data.users);
  }

  if (/^SELECT \* FROM users WHERE username = \? AND password = \?$/i.test(query)) {
    return cloneRows(data.users.filter((u) => u.username === params[0] && u.password === params[1]));
  }

  if (/^SELECT \* FROM users WHERE id = \?$/i.test(query)) {
    return cloneRows(data.users.filter((u) => u.id === params[0]));
  }

  if (/^SELECT id FROM users WHERE id = \?$/i.test(query)) {
    return data.users.filter((u) => u.id === params[0]).map((u) => ({ id: u.id }));
  }

  if (/^SELECT \* FROM tasks ORDER BY createdAt DESC$/i.test(query)) {
    return applyOrder(cloneRows(data.tasks), 'createdAt DESC');
  }

  if (/^SELECT id FROM tasks WHERE id = \?$/i.test(query)) {
    return data.tasks.filter((t) => t.id === params[0]).map((t) => ({ id: t.id }));
  }

  if (/^SELECT \* FROM messages WHERE senderId=\? OR recipientIds LIKE \? OR ccIds LIKE \? ORDER BY timestamp DESC$/i.test(query)) {
    const userId = params[0];
    return applyOrder(cloneRows(data.messages.filter((msg) => {
      const recipientIds = JSON.parse(msg.recipientIds || '[]');
      const ccIds = JSON.parse(msg.ccIds || '[]');
      return msg.senderId === userId || recipientIds.includes(userId) || ccIds.includes(userId);
    })), 'timestamp DESC');
  }

  if (/^SELECT \* FROM messages ORDER BY timestamp DESC$/i.test(query)) {
    return applyOrder(cloneRows(data.messages), 'timestamp DESC');
  }

  if (/^SELECT \* FROM letters WHERE senderId=\? OR recipientId=\? ORDER BY sentAt DESC, timestamp DESC$/i.test(query)) {
    const userId = params[0];
    const recipientId = params[1];
    return applyOrder(cloneRows(data.letters.filter((item) => item.senderId === userId || item.recipientId === recipientId)), 'sentAt DESC, timestamp DESC');
  }

  if (/^SELECT \* FROM letters ORDER BY sentAt DESC$/i.test(query)) {
    return applyOrder(cloneRows(data.letters), 'sentAt DESC');
  }

  if (/^SELECT \* FROM drafts WHERE senderId=\? ORDER BY lastModified DESC, createdAt DESC$/i.test(query)) {
    return applyOrder(cloneRows(data.drafts.filter((item) => item.senderId === params[0])), 'lastModified DESC, createdAt DESC');
  }

  if (/^SELECT \* FROM drafts ORDER BY lastModified DESC$/i.test(query)) {
    return applyOrder(cloneRows(data.drafts), 'lastModified DESC');
  }

  if (/^SELECT \* FROM drafts WHERE id = \?$/i.test(query)) {
    return cloneRows(data.drafts.filter((item) => item.id === params[0]));
  }

  if (/^SELECT \* FROM contact_groups WHERE ownerId=\?$/i.test(query)) {
    return cloneRows(data.contact_groups.filter((item) => item.ownerId === params[0]));
  }

  if (/^SELECT \* FROM contact_groups$/i.test(query)) {
    return cloneRows(data.contact_groups);
  }

  if (/^SELECT taskIds FROM user_priorities WHERE userId=\?$/i.test(query)) {
    return cloneRows(data.user_priorities.filter((item) => item.userId === params[0]).map((item) => ({ taskIds: item.taskIds })));
  }

  if (/^SELECT \* FROM user_labels WHERE userId=\?$/i.test(query)) {
    return cloneRows(data.user_labels.filter((item) => item.userId === params[0]));
  }

  if (/^SELECT taskId, labelId FROM task_label_map WHERE userId=\?$/i.test(query)) {
    return cloneRows(data.task_label_map.filter((item) => item.userId === params[0]).map((item) => ({ taskId: item.taskId, labelId: item.labelId })));
  }

  if (/^SELECT \* FROM notifications WHERE userId=\? ORDER BY timestamp DESC$/i.test(query)) {
    return applyOrder(cloneRows(data.notifications.filter((item) => item.userId === params[0])), 'timestamp DESC');
  }

  if (/^SELECT \* FROM notifications ORDER BY timestamp DESC$/i.test(query)) {
    return applyOrder(cloneRows(data.notifications), 'timestamp DESC');
  }

  if (/^SELECT key, value FROM system_settings$/i.test(query)) {
    return cloneRows(data.system_settings);
  }

  if (/^SELECT name FROM units$/i.test(query)) {
    return cloneRows(data.units.map((item) => ({ name: item.name })));
  }

  if (/^SELECT name FROM positions$/i.test(query)) {
    return cloneRows(data.positions.map((item) => ({ name: item.name }))); }

  if (/^SELECT id FROM (\w+) WHERE id = \?$/i.test(query)) {
    const [, table] = query.match(/^SELECT id FROM (\w+) WHERE id = \?$/i);
    return cloneRows((data[table] || []).filter((item) => item.id === params[0]).map((item) => ({ id: item.id })));
  }

  return [];
};

const run = async (sql, params = []) => {
  const query = sql.trim();
  const data = ensureStore();

  const insertMatch = query.match(/^INSERT(?: OR (REPLACE|IGNORE))? INTO (\w+) \(([^)]+)\) VALUES \(([^)]+)\)$/i);
  if (insertMatch) {
    const mode = insertMatch[1];
    const tableName = insertMatch[2];
    const cols = parseColumns(insertMatch[3]);
    const row = {};
    cols.forEach((col, idx) => {
      row[col] = params[idx];
    });
    const table = data[tableName] || [];

    const primaryKey = col => col === 'id' || col === 'userId' || col === 'name' || col === 'key';
    const existingIndex = table.findIndex((item) => {
      if (tableName === 'task_label_map') {
        return item.userId === row.userId && item.taskId === row.taskId && item.labelId === row.labelId;
      }
      if (primaryKey(cols[0])) {
        return item[cols[0]] === row[cols[0]];
      }
      return false;
    });

    if (mode === 'IGNORE' && existingIndex !== -1) {
      return { changes: 0 };
    }
    if (mode === 'REPLACE' && existingIndex !== -1) {
      table[existingIndex] = row;
      writeStore();
      return { changes: 1, lastID: row.id || null };
    }
    if (existingIndex !== -1 && mode !== 'IGNORE') {
      table[existingIndex] = { ...table[existingIndex], ...row };
      writeStore();
      return { changes: 1, lastID: row.id || null };
    }

    table.push(row);
    data[tableName] = table;
    writeStore();
    return { changes: 1, lastID: row.id || null };
  }

  const updateMatch = query.match(/^UPDATE (\w+) SET ([\s\S]+) WHERE id=\?$/i);
  if (updateMatch) {
    const tableName = updateMatch[1];
    const cols = parseSetColumns(updateMatch[2]);
    const table = data[tableName] || [];
    const id = params[params.length - 1];
    const rowIndex = table.findIndex((item) => item.id === id);
    if (rowIndex === -1) {
      return { changes: 0 };
    }
    cols.forEach((col, idx) => {
      table[rowIndex][col] = params[idx];
    });
    writeStore();
    return { changes: 1, lastID: id };
  }

  const deleteMatch = query.match(/^DELETE FROM (\w+) WHERE (id|name)=\?$/i);
  if (deleteMatch) {
    const tableName = deleteMatch[1];
    const key = deleteMatch[2];
    const table = data[tableName] || [];
    const beforeLength = table.length;
    data[tableName] = table.filter((item) => item[key] !== params[0]);
    writeStore();
    return { changes: beforeLength - data[tableName].length };
  }

  const updateReadMatch = query.match(/^UPDATE notifications SET isRead=1 WHERE id=\?$/i);
  if (updateReadMatch) {
    const item = data.notifications.find((n) => n.id === params[0]);
    if (!item) return { changes: 0 };
    item.isRead = 1;
    writeStore();
    return { changes: 1 };
  }

  throw new Error(`Unsupported SQL operation: ${query}`);
};

const prepare = (sql) => ({
  run: async (...params) => run(sql, params),
  get: async (...params) => get(sql, params),
  all: async (...params) => all(sql, params)
});

export default {
  get,
  all,
  run,
  prepare
};
