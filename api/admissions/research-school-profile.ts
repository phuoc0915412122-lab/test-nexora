import fs from 'node:fs';
import path from 'node:path';
import { researchSchoolProfile } from '../../scripts/school_profile_research.mjs';
import { getInstitutionPolicyByCode } from '../../src/data/institutionPolicyDirectory.js';

export const maxDuration = 60;

type ApiReq = {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
};
type ApiRes = {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (data: unknown) => unknown };
};

let cachedInstitutions: unknown[] | null = null;

function loadInstitutionsFromDist() {
  if (cachedInstitutions) return cachedInstitutions;
  const candidates = [
    path.join(process.cwd(), 'src/data/audited_dist/02_institutions.json'),
    path.resolve(process.cwd(), 'NX/src/data/audited_dist/02_institutions.json')
  ];
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      cachedInstitutions = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      return cachedInstitutions;
    }
  }
  return [];
}

export default async function handler(req: ApiReq, res: ApiRes) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string'
      ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })()
      : (req.body || {});
    const forwarded = req.headers?.['x-forwarded-for'];
    const clientKey = (Array.isArray(forwarded) ? forwarded[0] : forwarded || req.socket?.remoteAddress || 'vercel-client').toString();

    const result = await researchSchoolProfile({
      body,
      clientKey,
      env: process.env,
      loadInstitutions: async () => loadInstitutionsFromDist(),
      loadPolicy: async (institutionCode: string) => getInstitutionPolicyByCode(institutionCode)
    });

    for (const [name, value] of Object.entries(result.headers || {})) {
      res.setHeader(name, String(value));
    }
    return res.status(result.status).json(result.body);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn('[Vercel research-school-profile]', message);
    return res.status(500).json({
      success: false,
      error: 'Không thể xử lý yêu cầu tra cứu trường lúc này.'
    });
  }
}
