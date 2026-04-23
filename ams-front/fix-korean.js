const fs = require('fs');
const path = 'src/components/tabulator/TabulatorGrid.tsx';
const lines = fs.readFileSync(path, 'utf8').split(/\r?\n/);

const fixes = {
  41: '  /** 선택 버튼 밖에 클릭 시점에 선택 해제를 위해 사용. deselectById: 목록에서 제거 또는 그리드 전체 체크 해제 */',
  295: '        // checkOnly: 체크칸만 사용, 나머지 영역 "선택 전체" 막음',
  298: '            // 체크칸 아닌 곳 클릭 시 Tabulator row 선택 처리/전체 선택 막아버림',
  304: '          // 체크칸은 Tabulator 기본 동작으로 넘겨서 그냥 둠 (중요!!)',
  308: "        // default: 클릭이 강제 동작이면 여기서 return",
  309: "        if (selectionBehaviorResolved === 'default') return;",
  310: '',
  311: '        // rowClickToggle: 체크칸 제외하고 나머지 셀 클릭하면 토글',
  401: '      // 1) Tabulator 팝업/메뉴류는 무시',
  412: '      // 2) 편집 DOM 안쪽 클릭이면 무시 (input, 입력버튼, editor 영역 조작)',
  415: '      // 3) 편집 중인 셀 강제 종료 (그리드 바깥/안쪽 모두 포함)',
  429: '      // 외부 클릭 기존 로직 유지(blur 시 그래서 받아들이거나 cancel)',
  455: '      // 진짜 에디터만 제외 (나머지 포커스 이동). listAutocomplete는 Tab 처리 포함해서 다음 셀 이동 방향',
  467: '      // listAutocomplete 같은 input 셀은 value이므로 실제 값은 cell.getValue() 사용',
  519: '        moveAndEdit(cell, e.shiftKey ? -1 : 1);// Tab 시 레이아웃/헤더가 틀어지는 현상 방지: 다음 프레임에 redraw',
};

// Line numbers are 1-based in the file; array is 0-based
let out = [];
let i = 0;
while (i < lines.length) {
  const lineNum = i + 1;
  if (lineNum === 308) {
    // Replace one merged line with two lines
    out.push(fixes[308]);
    out.push(fixes[309]);
    i++;
    continue;
  }
  if (fixes[lineNum] !== undefined) {
    out.push(fixes[lineNum]);
  } else {
    out.push(lines[i]);
  }
  i++;
}

fs.writeFileSync(path, out.join('\n'), 'utf8');
console.log('Done.');
