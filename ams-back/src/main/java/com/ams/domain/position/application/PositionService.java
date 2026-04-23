package com.ams.domain.position.application;

import com.ams.domain.position.domain.Position;
import com.ams.domain.position.dto.PositionRequest;
import com.ams.domain.position.dto.PositionResponse;
import com.ams.domain.position.repository.PositionRepository;
import com.ams.domain.user.repository.UserRepository;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.TenantContext;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 직위 서비스
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PositionService {
    
    private final PositionRepository positionRepository;
    private final UserRepository userRepository;
    
    /**
     * 현재 회사 ID 조회
     */
    private Long getCompanyId() {
        Long companyId = TenantContext.getCurrentTenant();
        if (companyId == null) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }
        return companyId;
    }
    
    /**
     * 직위 목록 조회
     */
    public List<PositionResponse> getPositions() {
        Long companyId = getCompanyId();
        List<Position> positions = positionRepository.findByCompanyIdOrderByPosLvlAscPosNmAsc(companyId);
        
        // 직위별 멤버 수 조회
        Map<Long, Integer> memberCountMap = getMemberCountMap(companyId);
        
        return positions.stream()
                .map(p -> PositionResponse.from(p, memberCountMap.getOrDefault(p.getPosId(), 0)))
                .collect(Collectors.toList());
    }
    
    /**
     * 레벨별 그룹 직위 목록 조회
     */
    public List<PositionResponse.Grouped> getGroupedPositions() {
        Long companyId = getCompanyId();
        List<Position> positions = positionRepository.findByCompanyIdOrderByPosLvlAscPosNmAsc(companyId);
        Map<Long, Integer> memberCountMap = getMemberCountMap(companyId);
        
        // 레벨별 그룹핑
        Map<Integer, List<Position>> groupedByLevel = positions.stream()
                .collect(Collectors.groupingBy(Position::getPosLvl));
        
        List<PositionResponse.Grouped> result = new ArrayList<>();
        List<Integer> levels = positionRepository.findDistinctPosLvlsByCompanyId(companyId);
        
        for (Integer level : levels) {
            List<Position> levelPositions = groupedByLevel.getOrDefault(level, new ArrayList<>());
            List<PositionResponse> positionResponses = levelPositions.stream()
                    .map(p -> PositionResponse.from(p, memberCountMap.getOrDefault(p.getPosId(), 0)))
                    .collect(Collectors.toList());
            
            result.add(PositionResponse.Grouped.builder()
                    .level(level)
                    .positions(positionResponses)
                    .build());
        }
        
        return result;
    }
    
    /**
     * 직위 상세 조회
     */
    public PositionResponse getPosition(Long positionId) {
        Long companyId = getCompanyId();
        Position position = positionRepository.findByPosIdAndCompanyId(positionId, companyId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.POSITION_NOT_FOUND));
        
        int memberCount = userRepository.countByPositionId(positionId);
        return PositionResponse.from(position, memberCount);
    }
    
    /**
     * 직위 생성
     */
    @Transactional
    public PositionResponse createPosition(PositionRequest.Create request) {
        Long companyId = getCompanyId();
        
        // 중복 체크 (같은 레벨 내 같은 이름)
        if (positionRepository.existsByCompanyIdAndPosLvlAndPosNm(companyId, request.getLevel(), request.getName())) {
            throw new BusinessException(BaseResponseCode.POSITION_NAME_DUPLICATE);
        }
        
        Position position = Position.builder()
                .companyId(companyId)
                .posNm(request.getName())
                .posLvl(request.getLevel())
                .build();
        
        Position saved = positionRepository.save(position);
        log.info("Position created: posId={}, posNm={}, posLvl={}", saved.getPosId(), saved.getPosNm(), saved.getPosLvl());
        
        return PositionResponse.from(saved);
    }
    
    /**
     * 직위 수정
     */
    @Transactional
    public PositionResponse updatePosition(Long positionId, PositionRequest.Update request) {
        Long companyId = getCompanyId();
        Position position = positionRepository.findByPosIdAndCompanyId(positionId, companyId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.POSITION_NOT_FOUND));
        
        // 중복 체크 (자기 제외)
        if (positionRepository.existsByCompanyIdAndPosLvlAndPosNmAndPosIdNot(
                companyId, request.getLevel(), request.getName(), positionId)) {
            throw new BusinessException(BaseResponseCode.POSITION_NAME_DUPLICATE);
        }
        
        position.update(request.getName(), request.getLevel());
        log.info("Position updated: posId={}, posNm={}, posLvl={}", position.getPosId(), position.getPosNm(), position.getPosLvl());
        
        int memberCount = userRepository.countByPositionId(positionId);
        return PositionResponse.from(position, memberCount);
    }
    
    /**
     * 직위 삭제
     */
    @Transactional
    public void deletePosition(Long positionId) {
        Long companyId = getCompanyId();
        Position position = positionRepository.findByPosIdAndCompanyId(positionId, companyId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.POSITION_NOT_FOUND));
        
        // 사용 중인 직원 체크
        int memberCount = userRepository.countByPositionId(positionId);
        if (memberCount > 0) {
            throw new BusinessException(BaseResponseCode.POSITION_HAS_MEMBERS);
        }
        
        positionRepository.delete(position);
        log.info("Position deleted: posId={}, posNm={}", positionId, position.getPosNm());
    }
    
    /**
     * 직위별 멤버 수 조회
     */
    private Map<Long, Integer> getMemberCountMap(Long companyId) {
        List<Position> positions = positionRepository.findByCompanyIdOrderByPosLvlAscPosNmAsc(companyId);
        return positions.stream()
                .collect(Collectors.toMap(
                        Position::getPosId,
                        p -> userRepository.countByPositionId(p.getPosId())
                ));
    }
}
