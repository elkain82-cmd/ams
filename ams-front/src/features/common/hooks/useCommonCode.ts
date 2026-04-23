import { useState, useEffect, useCallback, useMemo } from 'react';
import { commonCodeApi, CommonCodeDetail } from '../api/commonCode.api';

/**
 * 공통코드 캐시 타입
 */
type CodeCache = Record<string, CommonCodeDetail[]>;

/**
 * 공통코드 Hook
 * 
 * 공통코드를 조회하고 캐싱하여, 코드명을 빠르게 조회할 수 있도록 합니다.
 */
export function useCommonCode(grpCds: string[] = []) {
  const [codeCache, setCodeCache] = useState<CodeCache>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  /**
   * 공통코드 로드
   */
  const loadCodes = useCallback(async (groupCodes: string[]) => {
    if (groupCodes.length === 0) return;

    try {
      setLoading(true);
      setError(null);

      // 이미 로드된 그룹 코드 필터링
      const codesToLoad = groupCodes.filter(grpCd => !codeCache[grpCd]);
      
      if (codesToLoad.length > 0) {
        const codes = await commonCodeApi.getCodesByGroups(codesToLoad);
        setCodeCache(prev => ({ ...prev, ...codes }));
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('공통코드 조회 실패'));
      console.error('공통코드 조회 실패:', err);
    } finally {
      setLoading(false);
    }
  }, [codeCache]);

  /**
   * 초기 로드
   */
  useEffect(() => {
    if (grpCds.length > 0) {
      loadCodes(grpCds);
    }
  }, [grpCds.join(',')]); // grpCds 배열이 변경될 때만 실행

  /**
   * 코드명 조회 함수 (한글명)
   * @param groupCode 그룹 코드
   * @param detailCode 상세 코드
   * @returns 코드명 또는 null
   */
  const getCodeName = useCallback((groupCode: string, detailCode: string): string | null => {
    const codes = codeCache[groupCode];
    if (!codes) {
      // 캐시에 없으면 로드 시도
      loadCodes([groupCode]);
      return null;
    }

    const code = codes.find(c => c.dtlCd === detailCode && c.useYn === 'Y');
    return code?.dtlNm || null;
  }, [codeCache, loadCodes]);

  /**
   * 코드명 조회 함수 (영문명)
   * @param groupCode 그룹 코드
   * @param detailCode 상세 코드
   * @returns 코드명 또는 null
   */
  const getCodeNameEn = useCallback((groupCode: string, detailCode: string): string | null => {
    const codes = codeCache[groupCode];
    if (!codes) {
      loadCodes([groupCode]);
      return null;
    }

    const code = codes.find(c => c.dtlCd === detailCode && c.useYn === 'Y');
    return code?.dtlNmEn || null;
  }, [codeCache, loadCodes]);

  /**
   * 코드 검증 함수
   * @param groupCode 그룹 코드
   * @param detailCode 상세 코드
   * @returns 유효한 코드인지 여부
   */
  const isValidCode = useCallback((groupCode: string, detailCode: string): boolean => {
    const codes = codeCache[groupCode];
    if (!codes) {
      return false;
    }

    return codes.some(c => c.dtlCd === detailCode && c.useYn === 'Y');
  }, [codeCache]);

  /**
   * 그룹 코드별 코드 목록 조회
   * @param groupCode 그룹 코드
   * @returns 사용 가능한 코드 목록
   */
  const getCodesByGroup = useCallback((groupCode: string): CommonCodeDetail[] => {
    const codes = codeCache[groupCode];
    if (!codes) {
      loadCodes([groupCode]);
      return [];
    }

    return codes.filter(c => c.useYn === 'Y');
  }, [codeCache, loadCodes]);

  return {
    codeCache,
    loading,
    error,
    getCodeName,
    getCodeNameEn,
    isValidCode,
    getCodesByGroup,
    loadCodes,
  };
}

/**
 * 전역 공통코드 Hook (싱글톤 패턴)
 * 
 * 앱 전체에서 하나의 공통코드 캐시를 공유합니다.
 */
let globalCodeCache: CodeCache = {};
let globalLoading = false;
let globalError: Error | null = null;
let loadPromise: Promise<void> | null = null;

/**
 * 전역 공통코드 조회 함수
 * @param groupCode 그룹 코드
 * @param detailCode 상세 코드
 * @returns 코드명 또는 null
 */
export function getGlobalCodeName(groupCode: string, detailCode: string): string | null {
  const codes = globalCodeCache[groupCode];
  if (!codes) {
    // 캐시에 없으면 비동기로 로드 (이번 호출에는 null 반환)
    if (!globalLoading && !loadPromise) {
      loadPromise = commonCodeApi.getCodesByGroup(groupCode)
        .then(codes => {
          globalCodeCache[groupCode] = codes;
        })
        .catch(err => {
          globalError = err instanceof Error ? err : new Error('공통코드 조회 실패');
          console.error('공통코드 조회 실패:', err);
        })
        .finally(() => {
          loadPromise = null;
        });
    }
    return null;
  }

  const code = codes.find(c => c.dtlCd === detailCode && c.useYn === 'Y');
  return code?.dtlNm || null;
}

/**
 * 전역 공통코드 사전 로드 함수
 * @param grpCds 그룹 코드 배열
 */
export async function preloadCommonCodes(grpCds: string[]): Promise<void> {
  const codesToLoad = grpCds.filter(grpCd => !globalCodeCache[grpCd]);
  
  if (codesToLoad.length > 0) {
    try {
      globalLoading = true;
      const codes = await commonCodeApi.getCodesByGroups(codesToLoad);
      globalCodeCache = { ...globalCodeCache, ...codes };
    } catch (err) {
      globalError = err instanceof Error ? err : new Error('공통코드 조회 실패');
      console.error('공통코드 조회 실패:', err);
    } finally {
      globalLoading = false;
    }
  }
}
