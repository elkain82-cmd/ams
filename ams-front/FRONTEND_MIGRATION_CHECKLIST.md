# 프론트엔드 마이그레이션 체크리스트

백엔드 테이블 및 필드명 변경에 따른 프론트엔드 수정 사항

## ✅ 작업 완료 상태

### 1. API 타입 정의 수정 ✅ 완료

#### ✅ `src/features/hr/api/hrSettings.api.ts` ✅

**HrSettingsResponse**
- [x] `id` → `hrSetId`
- [ ] `workCodeType` → `workCodeTypCd`
- [ ] `timeDisplayUnit` → `timeDispUnitCd`
- [ ] `pcAutoAttendance` → `pcAutoAttdUseYn` (boolean → 'Y'/'N')
- [ ] `notifySelf` → `notifySelfUseYn` (boolean → 'Y'/'N')
- [ ] `notifyManager` → `notifyMgrUseYn` (boolean → 'Y'/'N')
- [ ] `notifyDepartment` → `notifyDeptUseYn` (boolean → 'Y'/'N')
- [ ] `notifyHr` → `notifyHrUseYn` (boolean → 'Y'/'N')
- [ ] `leaveAccrualType` → `leaveAccrualTypCd`
- [ ] `annualDate` → `annualBaseDt`
- [ ] `annualCarry` → `annualCarryUseYn` (boolean → 'Y'/'N')
- [ ] `rewardCarry` → `rewardCarryUseYn` (boolean → 'Y'/'N')
- [ ] `minusLeaveUse` → `minusLeaveUseYn` (string → 'Y'/'N')
- [ ] `calendarOption` → `calendarUseYn` (string → 'Y'/'N')
- [ ] `calendarPrintType` → `calendarPrintTypCd`
- [ ] `promotionManagement` → `promotionMngUseYn` (string → 'Y'/'N')
- [ ] `remoteWorkOption` → `remoteWorkUseYn` (string → 'Y'/'N')
- [ ] `payrollOption` → `payrollUseYn` (string → 'Y'/'N')
- [ ] `contractOption` → `contractUseYn` (string → 'Y'/'N')
- [ ] `certificateOption` → `certUseYn` (string → 'Y'/'N')
- [ ] `awayOption` → `awayUseYn` (string → 'Y'/'N')
- [ ] `leaveExtraYear` → `leaveExtraYearUseYn` (string → 'Y'/'N')

**HrSettingsUpdateRequest**
- [ ] 위와 동일한 필드명 변경

**WorkStatusResponse**
- [ ] `id` → `workStatId`
- [ ] `code` → `workStatCd`
- [ ] `includeWorkTime` → `includeWorkTimeCd`
- [ ] `sortOrder` → `sortOrd`
- [ ] `isActive` → 유지 (Boolean)

**WorkStatusRequest**
- [ ] `code` → `workStatCd`
- [ ] `includeWorkTime` → `includeWorkTimeCd`
- [ ] `sortOrder` → `sortOrd`

**CompanyHolidayResponse**
- [ ] `id` → `comHolId`
- [ ] `frequency` → `frequencyCd`
- [ ] `holidayType` → `holidayTypeCd`
- [ ] `name` → 유지
- [ ] `isActive` → 유지 (Boolean)

**CompanyHolidayRequest**
- [ ] `frequency` → `frequencyCd`
- [ ] `holidayType` → `holidayTypeCd`

**LeaveTypeResponse**
- [ ] `id` → `lvTypId`
- [ ] `productionType` → `productionTypCd`
- [ ] `timeBase` → `timeBaseCd`
- [ ] `sortOrder` → `sortOrd`
- [ ] `name` → 유지

**LeaveTypeRequest**
- [ ] `productionType` → `productionTypCd`
- [ ] `timeBase` → `timeBaseCd`
- [ ] `sortOrder` → `sortOrd`

**WorkLocationResponse**
- [ ] `id` → `workLocId`
- [ ] `name` → `workLocNm`
- [ ] `isActive` → 유지 (Boolean)

**WorkLocationRequest**
- [ ] `name` → `workLocNm`

**DailyWorkRuleResponse**
- [ ] `id` → `dayWorkRuleId`
- [ ] `name` → `dayWorkRuleNm`
- [ ] `code` → `dayWorkRuleCd`
- [ ] `commuteType` → `commuteTypCd`
- [ ] `breakTimeType` → `breakTimeTypCd`
- [ ] `overtimeRuleType` → `overtimeRuleTypCd`
- [ ] `sortOrder` → `sortOrd`
- [ ] `isActive` → 유지 (Boolean)

**DailyWorkRuleRequest**
- [ ] `name` → `dayWorkRuleNm`
- [ ] `code` → `dayWorkRuleCd`
- [ ] `commuteType` → `commuteTypCd`
- [ ] `breakTimeType` → `breakTimeTypCd`
- [ ] `overtimeRuleType` → `overtimeRuleTypCd`
- [ ] `sortOrder` → `sortOrd`

**BreakTimeDto**
- [ ] `id` → `brkTmId`

**OvertimeRuleDto**
- [ ] `id` → `otRuleId`

---

#### ✅ `src/api/department.ts` 또는 `src/features/hr/api/department.api.ts`

**DepartmentResponse**
- [ ] `id` → `deptId`
- [ ] `name` → `deptNm`
- [ ] `code` → `deptCd`
- [ ] `orderIndex` → `sortOrd`
- [ ] `parentId` → `parentDeptId`
- [ ] `path` → `depthPath`

**CreateDepartmentRequest**
- [ ] `parentId` → `parentDeptId`
- [ ] `name` → `deptNm`
- [ ] `code` → `deptCd`
- [ ] `orderIndex` → `sortOrd`

**UpdateDepartmentRequest**
- [ ] `name` → `deptNm`
- [ ] `code` → `deptCd`
- [ ] `orderIndex` → `sortOrd`

**MoveDepartmentRequest**
- [ ] `newParentId` → `newParentDeptId`
- [ ] `orderIndex` → `sortOrd`

**ReorderDepartmentRequest**
- [ ] `departmentIds` → 유지 (변경 없음)

**DepartmentMemberResponse**
- [ ] `id` → `userId` (사용자 ID)
- [ ] `userId` → `loginId` (로그인 ID)
- [ ] `name` → `userNm`
- [ ] `email` → `userEmail`
- [ ] `phone` → `userPhone`
- [ ] `mobile` → `userHp`
- [ ] `employeeNumber` → `empNo`
- [ ] `profileImageUrl` → `profileImgUrl`
- [ ] `status` → `userStatusCd`

---

#### ✅ `src/api/position.ts` 또는 `src/features/hr/api/position.api.ts`

**PositionResponse**
- [ ] `id` → `posId`
- [ ] `name` → `posNm`
- [ ] `level` → `posLvl`

**CreatePositionRequest**
- [ ] `name` → `name` (백엔드 Request는 `name` 유지, Response는 `posNm`)
- [ ] `level` → `level` (백엔드 Request는 `level` 유지, Response는 `posLvl`)

**UpdatePositionRequest**
- [ ] `name` → `name` (백엔드 Request는 `name` 유지, Response는 `posNm`)
- [ ] `level` → `level` (백엔드 Request는 `level` 유지, Response는 `posLvl`)

**GroupedPositionResponse**
- [ ] `level` → `level` (유지)
- [ ] `positions` → `positions` (유지, 내부 PositionResponse는 위와 같이 변경)

---

#### ✅ `src/api/duty.ts` 또는 `src/features/hr/api/duty.api.ts`

**DutyResponse**
- [ ] `id` → `dutyId`
- [ ] `name` → `dutyNm`
- [ ] `sortOrder` → `sortOrd`

**CreateDutyRequest**
- [ ] `name` → `name` (백엔드 Request는 `name` 유지, Response는 `dutyNm`)

**UpdateDutyRequest**
- [ ] `name` → `name` (백엔드 Request는 `name` 유지, Response는 `dutyNm`)

**ReorderDutyRequest**
- [ ] `dutyIds` → `dutyIds` (유지)

---

#### ✅ `src/api/worktype.ts` 또는 `src/features/hr/api/workType.api.ts`

**WorkType (Response)**
- [ ] `id` → `workTypId`
- [ ] `name` → `workTypNm`
- [ ] `code` → `workTypCd`
- [ ] `description` → `workTypDesc`
- [ ] `standardWorkHours` → `stdWorkHr`
- [ ] `sortOrder` → `sortOrd`

**CreateWorkTypeRequest**
- [ ] `name` → `name` (백엔드 Request는 `name` 유지, Response는 `workTypNm`)
- [ ] `code` → `code` (백엔드 Request는 `code` 유지, Response는 `workTypCd`)
- [ ] `description` → `description` (백엔드 Request는 `description` 유지, Response는 `workTypDesc`)
- [ ] `standardWorkHours` → `standardWorkHours` (백엔드 Request는 `standardWorkHours` 유지, Response는 `stdWorkHr`)

**UpdateWorkTypeRequest**
- [ ] 위와 동일

---

#### ✅ `src/features/hr/api/user.api.ts`

**UserResponse**
- [ ] `id` → `userId`
- [ ] `userId` → `loginId` (로그인 ID)
- [ ] `name` → `userNm`
- [ ] `email` → `userEmail`
- [ ] `phone` → `userPhone`
- [ ] `mobile` → `userHp`
- [ ] `employeeNumber` → `empNo`
- [ ] `profileImageUrl` → `profileImgUrl`
- [ ] `status` → `userStatusCd`
- [ ] `postcode` → `postCd`
- [ ] `address` → `addr`
- [ ] `addressDetail` → `addrDtl`

**CreateUserRequest**
- [ ] `userId` → `loginId` (로그인 ID)
- [ ] `name` → `userNm`
- [ ] `email` → `userEmail`
- [ ] `phone` → `userPhone`
- [ ] `mobile` → `userHp`
- [ ] `employeeNumber` → `empNo`
- [ ] `profileImageUrl` → `profileImgUrl`
- [ ] `status` → `userStatusCd`
- [ ] `postcode` → `postCd`
- [ ] `address` → `addr`
- [ ] `addressDetail` → `addrDtl`

**UpdateUserRequest**
- [ ] 위와 동일

---

### 2. 컴포넌트 수정

#### ✅ WorkCodeSettings.tsx (`src/pages/hr/components/hrSettings/WorkCodeSettings.tsx`)
- [ ] `settings.workCodeType` → `settings.workCodeTypCd`
- [ ] `settings.timeDisplayUnit` → `settings.timeDispUnitCd`
- [ ] `settings.pcAutoAttendance` → `settings.pcAutoAttdUseYn` ('Y'/'N' 변환)
- [ ] `settings.notifySelf` → `settings.notifySelfUseYn` ('Y'/'N' 변환)
- [ ] `settings.notifyManager` → `settings.notifyMgrUseYn` ('Y'/'N' 변환)
- [ ] `settings.notifyDepartment` → `settings.notifyDeptUseYn` ('Y'/'N' 변환)
- [ ] `settings.notifyHr` → `settings.notifyHrUseYn` ('Y'/'N' 변환)
- [ ] `ws.id` → `ws.workStatId`
- [ ] `ws.code` → `ws.workStatCd`
- [ ] `ws.includeWorkTime` → `ws.includeWorkTimeCd`
- [ ] `h.id` → `h.comHolId`
- [ ] `h.frequency` → `h.frequencyCd`
- [ ] `h.holidayType` → `h.holidayTypeCd`
- [ ] API 요청 시 필드명 변경

#### ✅ LeaveSettings.tsx (`src/pages/hr/components/hrSettings/LeaveSettings.tsx`)
- [ ] `lt.id` → `lt.lvTypId`
- [ ] `lt.productionType` → `lt.productionTypCd`
- [ ] `lt.timeBase` → `lt.timeBaseCd`
- [ ] `settings.annualCarry` → `settings.annualCarryUseYn` ('Y'/'N' 변환)
- [ ] `settings.rewardCarry` → `settings.rewardCarryUseYn` ('Y'/'N' 변환)
- [ ] API 요청 시 필드명 변경

#### ✅ DailyWorkRuleSettings.tsx (`src/pages/hr/components/hrSettings/DailyWorkRuleSettings.tsx`)
- [ ] `rule.id` → `rule.dayWorkRuleId`
- [ ] `rule.name` → `rule.dayWorkRuleNm`
- [ ] `rule.code` → `rule.dayWorkRuleCd`
- [ ] `rule.commuteType` → `rule.commuteTypCd`
- [ ] `rule.breakTimeType` → `rule.breakTimeTypCd`
- [ ] `rule.overtimeRuleType` → `rule.overtimeRuleTypCd`
- [ ] `bt.id` → `bt.brkTmId`
- [ ] `ot.id` → `ot.otRuleId`
- [ ] API 요청 시 필드명 변경

#### ✅ ScheduleSettings.tsx (`src/pages/hr/components/hrSettings/ScheduleSettings.tsx`)
- [ ] `location.id` → `location.workLocId`
- [ ] `location.name` → `location.workLocNm`
- [ ] API 요청 시 필드명 변경

#### ✅ EmployeesPage.tsx (`src/pages/hr/EmployeesPage.tsx`)
- [ ] `user.id` → `user.userId`
- [ ] `user.name` → `user.userNm`
- [ ] `user.email` → `user.userEmail`
- [ ] `user.phone` → `user.userPhone`
- [ ] `user.mobile` → `user.userHp`
- [ ] `user.employeeNumber` → `user.empNo`
- [ ] `user.profileImageUrl` → `user.profileImgUrl`
- [ ] `user.status` → `user.userStatusCd`
- [ ] `user.postcode` → `user.postCd`
- [ ] `user.address` → `user.addr`
- [ ] `user.addressDetail` → `user.addrDtl`

#### ✅ 기타 컴포넌트들
- [ ] `MemberManagementPanel.tsx` - Department, User 필드명 변경
- [ ] `useDepartmentMembers.ts` - Department, User 필드명 변경
- [ ] `useOrganizationTree.ts` - Department 필드명 변경
- [ ] `useDuties.ts` - Duty 필드명 변경
- [ ] `usePositions.ts` - Position 필드명 변경
- [ ] `useWorkTypes.ts` - WorkType 필드명 변경
- [ ] `useEmployees.ts` - User 필드명 변경
- [ ] 기타 모든 컴포넌트에서 변경된 필드명 사용하는 곳 확인

---

### 3. 유틸리티 함수 추가 필요

#### Boolean ↔ 'Y'/'N' 변환 함수
```typescript
// 'Y'/'N' → boolean
function ynToBoolean(yn: string | null | undefined): boolean {
  return yn === 'Y';
}

// boolean → 'Y'/'N'
function booleanToYn(bool: boolean | null | undefined): string {
  return bool ? 'Y' : 'N';
}
```

---

### 4. 추가 확인 사항

- [ ] 다른 컴포넌트에서 변경된 API를 사용하는 곳 확인
- [ ] 다른 컴포넌트에서 변경된 필드명을 직접 사용하는 곳 확인
- [ ] Formatter에서 변경된 필드명 사용하는 곳 확인
- [ ] Hook에서 변경된 필드명 사용하는 곳 확인

---

## 📝 작업 순서

1. **API 타입 정의 수정** (모든 API 파일)
   - `hrSettings.api.ts`
   - `department.api.ts` / `api/department.ts`
   - `position.api.ts` / `api/position.ts`
   - `duty.api.ts` / `api/duty.ts`
   - `workType.api.ts` / `api/worktype.ts`
   - `user.api.ts`
   - 모든 Response/Request 타입 필드명 변경
   - Boolean → 'Y'/'N' 변환 로직 추가

2. **Hook 수정**
   - `useDepartmentMembers.ts`
   - `useOrganizationTree.ts`
   - `useDuties.ts`
   - `usePositions.ts`
   - `useWorkTypes.ts`
   - `useEmployees.ts`
   - `useEmployee.ts`

3. **컴포넌트 수정**
   - `WorkCodeSettings.tsx`
   - `LeaveSettings.tsx`
   - `DailyWorkRuleSettings.tsx`
   - `ScheduleSettings.tsx`
   - `EmployeesPage.tsx`
   - `MemberManagementPanel.tsx`
   - 기타 모든 컴포넌트

4. **유틸리티 함수 추가**
   - Boolean ↔ 'Y'/'N' 변환 함수

5. **테스트**
   - 각 컴포넌트에서 API 호출 및 데이터 표시 확인
