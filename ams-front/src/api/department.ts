import http from '@/shared/api/http';

/**
 * 부서 응답 타입
 */
export interface DepartmentResponse {
  deptId: number;
  companyId: number;
  parentDeptId: number | null;
  managerId: string | null;  // 로그인 ID
  managerName: string | null;
  deptNm: string;
  deptCd: string;
  sortOrd: number;
  depth: number;
  depthPath: string;
  memberCount: number;
  saveDate: string;
  updateDate: string | null;
  children: DepartmentResponse[];
}

/**
 * 부서 생성 요청 타입
 */
export interface CreateDepartmentRequest {
  parentDeptId?: number | null;
  deptNm: string;
  deptCd: string;
  managerId?: string | null;
  sortOrd?: number;
}

/**
 * 부서 수정 요청 타입
 */
export interface UpdateDepartmentRequest {
  deptNm: string;
  deptCd: string;
  managerId?: string | null;
  sortOrd?: number;
}

/**
 * 부서 이동 요청 타입
 */
export interface MoveDepartmentRequest {
  newParentDeptId: number;
  sortOrd?: number;
}

/**
 * 부서 순서 변경 요청 타입
 */
export interface ReorderDepartmentRequest {
  departmentIds: number[];
}

/**
 * 부서 구성원 응답 타입
 */
export interface DepartmentMemberResponse {
  userId: string;  // 로그인 ID
  userNm: string;
  userEmail: string | null;
  userPhone: string | null;
  userHp: string | null;
  empNo: string | null;
  profileImgUrl: string | null;
  deptId: number | null;
  positionId: number | null;
  positionName: string | null;
  workTypeId: number | null;
  joinDate: string | null;
  userStatusCd: string;
  isManager: boolean; // 조직장 여부
}

/**
 * 부서(조직) API
 */
export const departmentApi = {
  /**
   * 조직 트리 조회
   */
  getOrganizationTree: async (): Promise<DepartmentResponse[]> => {
    const response = await http.get<{ success: boolean; data: DepartmentResponse[] }>(
      '/departments/tree'
    );
    return response.data.data;
  },

  /**
   * 부서 상세 조회
   */
  getDepartment: async (departmentId: number): Promise<DepartmentResponse> => {
    const response = await http.get<{ success: boolean; data: DepartmentResponse }>(
      `/departments/${departmentId}`
    );
    return response.data.data;
  },

  /**
   * 하위 부서 목록 조회
   */
  getChildDepartments: async (parentId: number): Promise<DepartmentResponse[]> => {
    const response = await http.get<{ success: boolean; data: DepartmentResponse[] }>(
      `/departments/${parentId}/children`
    );
    return response.data.data;
  },

  /**
   * 부서 생성
   */
  createDepartment: async (request: CreateDepartmentRequest): Promise<DepartmentResponse> => {
    const response = await http.post<{ success: boolean; data: DepartmentResponse }>(
      '/departments',
      request
    );
    return response.data.data;
  },

  /**
   * 부서 수정
   */
  updateDepartment: async (
    departmentId: number,
    request: UpdateDepartmentRequest
  ): Promise<DepartmentResponse> => {
    const response = await http.put<{ success: boolean; data: DepartmentResponse }>(
      `/departments/${departmentId}`,
      request
    );
    return response.data.data;
  },

  /**
   * 부서 이동
   */
  moveDepartment: async (
    departmentId: number,
    request: MoveDepartmentRequest
  ): Promise<DepartmentResponse> => {
    const response = await http.put<{ success: boolean; data: DepartmentResponse }>(
      `/departments/${departmentId}/move`,
      request
    );
    return response.data.data;
  },

  /**
   * 부서 순서 변경
   */
  reorderDepartments: async (
    parentId: number | null,
    request: ReorderDepartmentRequest
  ): Promise<void> => {
    const params = parentId !== null ? `?parentId=${parentId}` : '';
    await http.put(`/departments/reorder${params}`, request);
  },

  /**
   * 부서 삭제
   */
  deleteDepartment: async (departmentId: number): Promise<void> => {
    await http.delete(`/departments/${departmentId}`);
  },

  // ==================== 구성원 관리 API ====================

  /**
   * 부서 구성원 목록 조회
   */
  getDepartmentMembers: async (
    departmentId: number,
    keyword?: string
  ): Promise<DepartmentMemberResponse[]> => {
    const params = keyword ? `?keyword=${encodeURIComponent(keyword)}` : '';
    const response = await http.get<{ success: boolean; data: DepartmentMemberResponse[] }>(
      `/departments/${departmentId}/members${params}`
    );
    return response.data.data;
  },

  /**
   * 구성원 부서 이동 (userId: 로그인 ID)
   */
  moveMemberToDepartment: async (
    departmentId: number,
    userId: string
  ): Promise<DepartmentMemberResponse> => {
    const response = await http.put<{ success: boolean; data: DepartmentMemberResponse }>(
      `/departments/${departmentId}/members/${userId}`
    );
    return response.data.data;
  },

  /**
   * 조직장 선임 (userId: 로그인 ID)
   */
  setDepartmentManager: async (
    departmentId: number,
    userId: string
  ): Promise<DepartmentResponse> => {
    const response = await http.put<{ success: boolean; data: DepartmentResponse }>(
      `/departments/${departmentId}/manager/${userId}`
    );
    return response.data.data;
  },

  /**
   * 조직장 해제
   */
  removeDepartmentManager: async (departmentId: number): Promise<DepartmentResponse> => {
    const response = await http.delete<{ success: boolean; data: DepartmentResponse }>(
      `/departments/${departmentId}/manager`
    );
    return response.data.data;
  },
};

