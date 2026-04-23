import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "../../components/ui/button";

export function PositionsPage() {
  const [positions, setPositions] = useState([
    { grade: 1, titles: ["대표이사"] },
    { grade: 2, titles: ["표시장"] },
    { grade: 3, titles: ["전무", "상무", "이사"] },
    { grade: 4, titles: ["팀장", "부장", "차장", "과장"] },
    { grade: 5, titles: ["프로", "대리"] },
  ]);
  const [duties, setDuties] = useState(["기획", "관리", "영업", "생산", "기능", "시스템 응용"]);
  const [newPositionInputs, setNewPositionInputs] = useState<{[key: number]: boolean}>({});
  const [showDutyInput, setShowDutyInput] = useState(false);

  return (
    <div className="p-6">
      <h1 className="text-gray-900 mb-8">직위/직급 관리</h1>

      {/* Position Management Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm text-gray-900">직위 관리 (0)</h3>
          <Button 
            className="h-8 px-4 text-xs" 
            style={{ backgroundColor: "#6366F1" }}
            onClick={() => {
              const maxGrade = positions.length > 0 ? Math.max(...positions.map(p => p.grade)) : 0;
              setPositions([...positions, { grade: maxGrade + 1, titles: [] }]);
            }}
          >
            등급 추가
          </Button>
        </div>

        {/* Position Table */}
        <div className="border border-gray-100">
          <table className="w-full text-sm">
            <tbody>
              {positions.map((position, index) => (
                <tr key={position.grade} className="border-b border-gray-100 last:border-0">
                  <td className="px-4 py-3 bg-gray-50 text-gray-700 w-24">
                    {position.grade}등급
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {position.titles.map((title, titleIndex) => (
                        <div 
                          key={titleIndex}
                          className="px-3 py-1 bg-gray-50 text-gray-700 text-xs rounded flex items-center gap-1"
                        >
                          {title}
                          <button
                            onClick={() => {
                              const newPositions = [...positions];
                              const posIndex = newPositions.findIndex(p => p.grade === position.grade);
                              newPositions[posIndex].titles = newPositions[posIndex].titles.filter((_, i) => i !== titleIndex);
                              setPositions(newPositions);
                            }}
                            className="hover:bg-gray-200 rounded"
                          >
                            <X className="h-3 w-3 text-gray-500" />
                          </button>
                        </div>
                      ))}
                      {newPositionInputs[position.grade] && (
                        <input
                          type="text"
                          autoFocus
                          placeholder="직급명 입력"
                          className="px-3 py-1 border border-gray-300 text-xs rounded w-32"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const value = e.currentTarget.value.trim();
                              if (value) {
                                const newPositions = [...positions];
                                const posIndex = newPositions.findIndex(p => p.grade === position.grade);
                                newPositions[posIndex].titles.push(value);
                                setPositions(newPositions);
                              }
                              setNewPositionInputs({ ...newPositionInputs, [position.grade]: false });
                            } else if (e.key === 'Escape') {
                              setNewPositionInputs({ ...newPositionInputs, [position.grade]: false });
                            }
                          }}
                          onBlur={(e) => {
                            const value = e.currentTarget.value.trim();
                            if (value) {
                              const newPositions = [...positions];
                              const posIndex = newPositions.findIndex(p => p.grade === position.grade);
                              newPositions[posIndex].titles.push(value);
                              setPositions(newPositions);
                            }
                            setNewPositionInputs({ ...newPositionInputs, [position.grade]: false });
                          }}
                        />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 w-12">
                    <button 
                      onClick={() => setNewPositionInputs({ ...newPositionInputs, [position.grade]: true })}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <Plus className="h-4 w-4 text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4">
          <Button 
            className="h-8 px-6 text-xs" 
            style={{ backgroundColor: "#6366F1" }}
          >
            저장
          </Button>
        </div>
      </div>

      {/* Duty Management Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm text-gray-900">직무 관리</h3>
          <Button 
            className="h-8 px-4 text-xs" 
            style={{ backgroundColor: "#6366F1" }}
            onClick={() => setShowDutyInput(true)}
          >
            직무 추가
          </Button>
        </div>

        {/* Duty Tags */}
        <div className="border border-gray-100 p-4 min-h-[100px]">
          <div className="flex flex-wrap gap-2">
            {duties.map((duty, index) => (
              <div 
                key={index}
                className="px-3 py-1 bg-gray-50 text-gray-700 text-xs rounded flex items-center gap-1"
              >
                {duty}
                <button
                  onClick={() => {
                    setDuties(duties.filter((_, i) => i !== index));
                  }}
                  className="hover:bg-gray-200 rounded"
                >
                  <X className="h-3 w-3 text-gray-500" />
                </button>
              </div>
            ))}
            {showDutyInput && (
              <input
                type="text"
                autoFocus
                placeholder="직무명 입력"
                className="px-3 py-1 border border-gray-300 text-xs rounded w-32"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const value = e.currentTarget.value.trim();
                    if (value) {
                      setDuties([...duties, value]);
                    }
                    setShowDutyInput(false);
                  } else if (e.key === 'Escape') {
                    setShowDutyInput(false);
                  }
                }}
                onBlur={(e) => {
                  const value = e.currentTarget.value.trim();
                  if (value) {
                    setDuties([...duties, value]);
                  }
                  setShowDutyInput(false);
                }}
              />
            )}
          </div>
        </div>

        <div className="mt-4">
          <Button 
            className="h-8 px-6 text-xs" 
            style={{ backgroundColor: "#6366F1" }}
          >
            저장
          </Button>
        </div>
      </div>
    </div>
  );
}
