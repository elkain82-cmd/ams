import { jwtDecode } from 'jwt-decode';

/**
 * JWT 토큰의 만료 시간을 추출하는 유틸리티
 * 
 * Why: 토큰 만료 시간을 체크하여 자동 로그아웃 기능 구현
 */
interface JwtPayload {
  exp: number; // 만료 시간 (Unix timestamp)
  iat: number; // 발급 시간 (Unix timestamp)
  [key: string]: any;
}

/**
 * 토큰의 만료 시간을 반환 (밀리초)
 * @param token JWT 토큰
 * @returns 만료 시간 (밀리초), 토큰이 없거나 파싱 실패 시 null
 */
export function getTokenExpirationTime(token: string | null): number | null {
  if (!token) {
    return null;
  }

  try {
    const decoded = jwtDecode<JwtPayload>(token);
    if (decoded.exp) {
      // exp는 초 단위이므로 밀리초로 변환
      return decoded.exp * 1000;
    }
    return null;
  } catch (error) {
    console.error('Failed to decode token:', error);
    return null;
  }
}

/**
 * 토큰이 만료되었는지 확인
 * @param token JWT 토큰
 * @param bufferMs 만료 전 버퍼 시간 (밀리초, 기본값: 0)
 * @returns 만료되었으면 true, 아니면 false
 */
export function isTokenExpired(token: string | null, bufferMs: number = 0): boolean {
  const expirationTime = getTokenExpirationTime(token);
  if (!expirationTime) {
    return true; // 토큰이 없거나 파싱 실패 시 만료로 간주
  }

  const now = Date.now();
  return now >= (expirationTime - bufferMs);
}

/**
 * 토큰이 만료되기까지 남은 시간을 반환 (밀리초)
 * @param token JWT 토큰
 * @returns 남은 시간 (밀리초), 토큰이 없거나 만료되었으면 0
 */
export function getTokenTimeRemaining(token: string | null): number {
  const expirationTime = getTokenExpirationTime(token);
  if (!expirationTime) {
    return 0;
  }

  const now = Date.now();
  const remaining = expirationTime - now;
  return Math.max(0, remaining);
}

/**
 * 토큰이 만료되기까지 남은 시간을 분 단위로 반환
 * @param token JWT 토큰
 * @returns 남은 시간 (분), 토큰이 없거나 만료되었으면 0
 */
export function getTokenTimeRemainingInMinutes(token: string | null): number {
  const remainingMs = getTokenTimeRemaining(token);
  return Math.floor(remainingMs / (1000 * 60));
}
