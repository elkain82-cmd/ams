package com.ams.global.common.paging;

import org.springframework.data.domain.Pageable;

/**
 * Domain paging request type.
 * 
 * Why: isolate Spring Data Pageable from application layer (PR5).
 * NOTE: Spring Data types are used only in infrastructure layer (Adapter).
 */
public class PageQuery {
    
    private final int page;  // 0-based
    private final int size;

    private PageQuery(int page, int size) {
        this.page = page;
        this.size = size;
    }

    /**
     * Create PageQuery with page and size.
     * 
     * @param page 0-based page number
     * @param size page size
     * @return PageQuery instance
     */
    public static PageQuery of(int page, int size) {
        return new PageQuery(page, size);
    }

    /**
     * Convert from Spring Data Pageable.
     * 
     * Why: Service layer receives Pageable from Controller and converts to domain type.
     * 
     * @param pageable Spring Data Pageable
     * @return PageQuery instance
     */
    public static PageQuery from(Pageable pageable) {
        return new PageQuery(pageable.getPageNumber(), pageable.getPageSize());
    }

    public int getPage() {
        return page;
    }

    public int getSize() {
        return size;
    }
}
