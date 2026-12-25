import database from '../../api/db.json' with { type: 'json' };

// Online versie van /api/documents (lokaal doet api/server.mjs dit)
export default async () => Response.json(database.documents);
