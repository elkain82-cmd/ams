package com.ams.global.common.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.data.domain.Page;

import java.util.List;

/**
 * 페이징 응답 포맷
 */
@Getter
@AllArgsConstructor
public class PageResponse<T> {
    
    private List<T> content;
    private int page;
    private int size;
    private long totalElements;
    private int totalPages;
    private boolean first;
    private boolean last;
    
    public static <T> PageResponse<T> from(Page<T> page) {
        return new PageResponse<>(
            page.getContent(),
            page.getNumber(),
            page.getSize(),
            page.getTotalElements(),
            page.getTotalPages(),
            page.isFirst(),
            page.isLast()
        );
    }

    /**
     * Create PageResponse from domain paging result.
     * 
     * Why: UseCase uses domain types (PagedResult), not Spring Data Page (PR5).
     */
    public static <T> PageResponse<T> of(List<T> content, int pageNumber, int pageSize, long totalElements, int totalPages) {
        boolean first = pageNumber == 0;
        boolean last = pageNumber >= totalPages - 1;
        return new PageResponse<>(content, pageNumber, pageSize, totalElements, totalPages, first, last);
    }
}

