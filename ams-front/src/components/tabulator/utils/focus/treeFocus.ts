// ✅ requestAnimationFrame 2번 + microtask 정도로 렌더 타이밍 여유 주기
const raf = () => new Promise<void>((res) => requestAnimationFrame(() => res()));
const sleep0 = () => new Promise<void>((res) => setTimeout(res, 0));

// 렌더링 완료 대기 헬퍼
const waitForRender = async () => {
  await raf();
  await raf();
  await sleep0();
};

// 부모 row 아래에서 __rowKey로 자식 rowComp 찾기
const findChildRowByKey = (parentRow: any, key: string) => {
  const kids = (parentRow?.getTreeChildren?.() ?? []).filter(Boolean);
  return kids.find((r: any) => String(r?.getData?.()?.__rowKey ?? '') === String(key));
};

// ✅ 어떤 테이블이든 "현재 편집중"이면 닫아주는 안전 장치
const cancelAnyEdit = (table: any) => {
  try {
    table?.modules?.edit?.cancelEdit?.();
  } catch {}
  try {
    table?.cancelEdit?.();
  } catch {}
};

/**
 * ✅ path(루트~타겟까지 __rowKey 배열) 를 따라가며
 * - 부모 expand
 * - children에서 다음 rowComp를 찾아 내려감
 * - 마지막 셀(field)로 scroll + edit 진입
 */
export const expandPathAndFocusByTreeWalk = async (table: any, path: string[], field: string) => {
  if (!table || !Array.isArray(path) || path.length === 0 || !field) return;

  // 1) 루트는 getRow로만 잡는다 (루트는 항상 존재해야 함)
  const rootKey = String(path[0]);
  let cur = table.getRow?.(rootKey);
  if (!cur) return;

  // 2) 루트 아래로는 "트리 children 탐색"으로 내려간다
  for (let i = 1; i < path.length; i += 1) {
    const nextKey = String(path[i]);

    // 부모 확장
    try {
      cur.treeExpand?.();
    } catch {}

    // 렌더/rowComp 연결될 시간 확보
    await waitForRender();

    // 자식 rowComp 찾기
    let nextRow = findChildRowByKey(cur, nextKey);

    // 간헐적으로 children이 늦게 붙는 경우: redraw 1회 시도
    if (!nextRow) {
      try {
        table.redraw?.(true);
      } catch {}
      await waitForRender();
      nextRow = findChildRowByKey(cur, nextKey);
    }

    // 그래도 없으면 포커싱 불가
    if (!nextRow) return;

    cur = nextRow;
  }

  // 3) 타겟 셀로 이동 + 편집 진입
  try {
    cur.scrollTo?.();
  } catch {}

  await raf();
  await raf();

  const cell = cur.getCell?.(field);
  if (!cell) return;

  // 다른 셀 편집중이면 닫고 들어가기
  cancelAnyEdit(table);

  // 트리/formatter 상황에서 edit이 한 프레임 늦게 먹는 경우가 있어 retry
  setTimeout(() => {
    try {
      cell.edit?.();
      setTimeout(() => {
        try {
          cell.edit?.();
        } catch {}
      }, 0);
    } catch {}
  }, 0);
};

// ✅ 부모 rowComp 아래에 방금 추가한 TMP 자식을 찾아 포커스/편집 진입
export const focusNewChildUnderParent = async (
  table: any,
  parentRowComp: any,
  childKey: string,
  field: string,
) => {
  if (!table || !parentRowComp || !childKey || !field) return;

  try {
    parentRowComp.treeExpand?.();
  } catch {}

  // 렌더/트리 연결 시간
  await raf();
  await raf();
  await sleep0();

  let childRow = findChildRowByKey(parentRowComp, childKey);

  // 간헐적 지연 대응: redraw 1회
  if (!childRow) {
    try {
      table.redraw?.(true);
    } catch {}
    await raf();
    await raf();
    await sleep0();
    childRow = findChildRowByKey(parentRowComp, childKey);
  }

  if (!childRow) return;

  try {
    childRow.scrollTo?.();
  } catch {}

  await raf();
  await raf();

  const cell = childRow.getCell?.(field);
  if (!cell) return;

  cancelAnyEdit(table);

  // 트리/formatter 환경에서 한 프레임 늦게 먹는 경우가 있어서 2회 시도
  setTimeout(() => {
    try {
      cell.edit?.();
      setTimeout(() => {
        try {
          cell.edit?.();
        } catch {}
      }, 0);
    } catch {}
  }, 0);
};
