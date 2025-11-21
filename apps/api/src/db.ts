// apps/api/src/db.ts
import sql from 'mssql';
const dotenv = require('dotenv');
dotenv.config();

const config: sql.config = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || 'Mp2025DicriPrueba$',
  server: process.env.DB_SERVER || 'dbSqlServer',
  port: parseInt(process.env.DB_PORT || '1433', 10),
  database: process.env.DB_DATABASE || 'DICRI',
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

let pool: sql.ConnectionPool | null = null;

export async function getPool() {
  if (!pool) {
    pool = await sql.connect(config);
  }
  return pool;
}

export async function execSP(
  procName: string,
  params: Record<
    string,
    { type: sql.ISqlTypeFactory; value: unknown; output?: boolean }
  > = {}
) {
  const pool = await getPool();
  const request = pool.request();

  for (const [name, param] of Object.entries(params)) {
    if (param.output) {
      request.output(name, param.type as any);
    } else {
      request.input(name, param.type as any, param.value as any);
    }
  }

  const result = await request.execute(procName);
  return result;
}

export { sql };
