import http from '@/shared/api/http';

/**
 * 공통코드 상세 정보 (MES 구조)
 */
export interface CommonCodeDetail {
  grpCd: string;      // 그룹 코드
  dtlCd: string;      // 상세 코드
  dtlNm: string;      // 상세 코드명 (한글)
  dtlNmEn?: string;   // 상세 코드명 (영문)
  sortNo?: number;    // 정렬 순서
  useYn: string;      // 사용 여부 (Y/N)
}

/**
 * 공통코드 API
 */
export const commonCodeApi = {
  /**
   * 그룹 코드별 공통코드 상세 목록 조회
   * @param grpCd 그룹 코드
   * @returns 공통코드 상세 목록
   */
  getCodesByGroup: async (grpCd: string): Promise<CommonCodeDetail[]> => {
    const response = await http.get<{ data: CommonCodeDetail[] }>(`/common-codes/${grpCd}`);
    return response.data.data;
  },

  /**
   * 여러 그룹 코드의 공통코드 상세 목록 조회
   * @param grpCds 그룹 코드 배열
   * @returns 그룹 코드별 공통코드 상세 목록 맵
   */
  getCodesByGroups: async (grpCds: string[]): Promise<Record<string, CommonCodeDetail[]>> => {
    // Spring Boot @RequestParam List<String>은 ?grpCds=CODE1&grpCds=CODE2 형태로 전달
    const response = await http.get<{ data: Record<string, CommonCodeDetail[]> }>(
      '/common-codes',
      {
        params: { grpCds },
        paramsSerializer: {
          indexes: null, // 배열을 반복 파라미터로 변환
        },
      }
    );
    return response.data.data;
  },
};
