// In-memory DB for demo purposes
// Uses global to persist across HMR in development

const globalForDb = global;

if (!globalForDb.db) {
    globalForDb.db = {
        families: [],
        users: [],
        matches: [],
        edges: [], // { from, to, type: 'vouch' | 'parent' | 'child' }
    };
}

export const db = globalForDb.db;

export function resetDb() {
    db.families = [];
    db.users = [];
    db.matches = [];
    db.edges = [];
}
