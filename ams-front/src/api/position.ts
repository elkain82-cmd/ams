import http from '@/shared/api/http';

/**
 * 직위 응답 타입
 */
export interface PositionResponse {
  posId: number;
  posNm: string;
  posLvl: number;
  memberCount: number;
}

/**
 * 레벨별 그룹 직위 응답 타입
 */
export interface GroupedPositionResponse {
  level: number;
  positions: PositionResponse[];
}

/**
 * 직위 생성 요청 타입
 */
export interface CreatePositionRequest {
  name: string;
  level: number;
}

/**
 * 직위 수정 요청 타입
 */
export interface UpdatePositionRequest {
  name: string;
  level: number;
}

/**
 * 직위 API
 */
export const positionApi = {
  /**
   * 직위 목록 조회
   */
  getPositions: async (): Promise<PositionResponse[]> => {
    const response = await http.get<{ success: boolean; data: PositionResponse[] }>(
      '/positions'
    );
    return response.data.data;
  },

  /**
   * 레벨별 그룹 직위 조회
   */
  getGroupedPositions: async (): Promise<GroupedPositionResponse[]> => {
    const response = await http.get<{ success: boolean; data: GroupedPositionResponse[] }>(
      '/positions/grouped'
    );
    return response.data.data;
  },

  /**
   * 직위 상세 조회
   */
  getPosition: async (positionId: number): Promise<PositionResponse> => {
    const response = await http.get<{ success: boolean; data: PositionResponse }>(
      `/positions/${positionId}`
    );
    return response.data.data;
  },

  /**
   * 직위 생성
   */
  createPosition: async (request: CreatePositionRequest): Promise<PositionResponse> => {
    const response = await http.post<{ success: boolean; data: PositionResponse }>(
      '/positions',
      request
    );
    return response.data.data;
  },

  /**
   * 직위 수정
   */
  updatePosition: async (
    positionId: number,
    request: UpdatePositionRequest
  ): Promise<PositionResponse> => {
    const response = await http.put<{ success: boolean; data: PositionResponse }>(
      `/positions/${positionId}`,
      request
    );
    return response.data.data;
  },

  /**
   * 직위 삭제
   */
  deletePosition: async (positionId: number): Promise<void> => {
    await http.delete(`/positions/${positionId}`);
  },
};

