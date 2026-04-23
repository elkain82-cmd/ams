package com.ams.global.common.paging;

import java.util.List;

/**
 * Domain paging result type.
 * 
 * Why: isolate Spring Data Page from application layer (PR5).
 * UseCase and Port use this type instead of Spring Data Page.
 */
public class PagedResult<T> {
    
    private final List<T> content;
    private final int pageNumber;
    private final int pageSize;
    private final long totalElements;
    private final int totalPages;

    private PagedResult(List<T> content, int pageNumber, int pageSize, long totalElements, int totalPages) {
        this.content = content;
        this.pageNumber = pageNumber;
        this.pageSize = pageSize;
        this.totalElements = totalElements;
        this.totalPages = totalPages;
    }

    /**
     * Create PagedResult with all paging metadata.
     */
    public static <T> PagedResult<T> of(List<T> content, int pageNumber, int pageSize, long totalElements, int totalPages) {
        return new PagedResult<>(content, pageNumber, pageSize, totalElements, totalPages);
    }

    public List<T> getContent() {
        return content;
    }

    public int getPageNumber() {
        return pageNumber;
    }

    public int getPageSize() {
        return pageSize;
    }

    public long getTotalElements() {
        return totalElements;
    }

    public int getTotalPages() {
        return totalPages;
    }

    public boolean hasContent() {
        return content != null && !content.isEmpty();
    }
}
