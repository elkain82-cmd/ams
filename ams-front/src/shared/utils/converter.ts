/**
 * 공통 변환 유틸리티 함수
 * Boolean ↔ 'Y'/'N' 변환을 위한 헬퍼 함수들
 */

/**
 * 'Y'/'N' 문자열을 boolean으로 변환
 * @param yn 'Y' 또는 'N' 문자열
 * @returns 'Y'인 경우 true, 그 외 false
 */
export function ynToBoolean(yn: string | null | undefined): boolean {
  return yn === 'Y';
}

/**
 * boolean을 'Y'/'N' 문자열로 변환
 * @param bool boolean 값
 * @returns true인 경우 'Y', false인 경우 'N'
 */
export function booleanToYn(bool: boolean | null | undefined): string {
  return bool ? 'Y' : 'N';
}

/**
 * 배열 내 모든 객체의 특정 필드를 boolean에서 'Y'/'N'으로 변환
 * @param items 변환할 객체 배열
 * @param fields 변환할 필드명 배열
 */
export function convertBooleanFieldsToYn<T extends Record<string, unknown>>(
  items: T[],
  fields: (keyof T)[]
): T[] {
  return items.map((item) => {
    const converted = { ...item };
    fields.forEach((field) => {
      if (typeof converted[field] === 'boolean') {
        (converted as Record<string, unknown>)[field as string] = booleanToYn(
          converted[field] as boolean
        );
      }
    });
    return converted;
  });
}

/**
 * 객체의 특정 필드를 boolean에서 'Y'/'N'으로 변환
 * @param item 변환할 객체
 * @param fields 변환할 필드명 배열
 */
export function convertObjectBooleanFieldsToYn<T extends Record<string, unknown>>(
  item: T,
  fields: (keyof T)[]
): T {
  const converted = { ...item };
  fields.forEach((field) => {
    if (typeof converted[field] === 'boolean') {
      (converted as Record<string, unknown>)[field as string] = booleanToYn(
        converted[field] as boolean
      );
    }
  });
  return converted;
}
