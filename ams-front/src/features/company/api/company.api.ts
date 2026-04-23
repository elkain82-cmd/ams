import http from '@/shared/api/http';

interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
}

function pickStr(
  r: Record<string, unknown>,
  camel: string,
  snake: string,
): string | null {
  const v = r[camel] ?? r[snake];
  if (v == null || v === '') return null;
  return String(v);
}

function pickNum(r: Record<string, unknown>, camel: string, snake: string): number | undefined {
  const v = r[camel] ?? r[snake];
  if (v == null || v === '') return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

export interface CompanySummary {
  companyId: number;
  companyNm: string | null;
}

function normalizeCompany(raw: unknown): CompanySummary | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const companyId = pickNum(r, 'companyId', 'company_id');
  if (companyId == null) return null;
  return {
    companyId,
    companyNm: pickStr(r, 'companyNm', 'company_nm'),
  };
}

/** GET /api/companies/{companyId} */
export async function getCompanyById(companyId: number): Promise<CompanySummary | null> {
  try {
    const r = await http.get<ApiResponse<unknown>>(`/companies/${companyId}`);
    return normalizeCompany(r.data.data);
  } catch {
    return null;
  }
}
