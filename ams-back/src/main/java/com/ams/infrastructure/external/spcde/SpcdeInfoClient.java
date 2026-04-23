package com.ams.infrastructure.external.spcde;

import com.ams.global.config.PublicDataSpcdeProperties;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * 한국천문연구원 특일정보 API 클라이언트 (공공데이터포털)
 * getRestDeInfo: 공휴일/대체휴일/임시공휴일 등 연·월별 특일 조회
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class SpcdeInfoClient {

    private static final String OPERATION_GET_REST_DE_INFO = "/getRestDeInfo";
    private static final int ROWS_PER_PAGE = 100;
    private static final Pattern ITEM_PATTERN = Pattern.compile("<item>(.*?)</item>", Pattern.DOTALL);
    private static final Pattern LOCDATE_PATTERN = Pattern.compile("<locdate>(\\d{8})</locdate>");
    private static final Pattern DATE_NAME_PATTERN = Pattern.compile("<dateName>([^<]*)</dateName>");
    private static final Pattern IS_HOLIDAY_PATTERN = Pattern.compile("<isHoliday>([YN])</isHoliday>");

    private final PublicDataSpcdeProperties properties;
    private final RestTemplate restTemplate;

    /** 연도별 캐시(API 호출 절감). 스케줄 무효화 없이 앱 재기동 시 갱신 */
    private final Map<Integer, List<SpcdeItem>> cacheByYear = new HashMap<>();

    /**
     * 해당 연도 공휴일(공공기관 휴일) 목록 조회
     * isHoliday=Y 인 특일만 반환. serviceKey 없으면 빈 목록
     */
    public List<SpcdeItem> getHolidaysForYear(int year) {
        if (properties.getServiceKey() == null || properties.getServiceKey().isBlank()) {
            log.debug("공공데이터 특일정보 API 키 미설정, 공휴일 조회 스킵");
            return List.of();
        }
        synchronized (cacheByYear) {
            if (cacheByYear.containsKey(year)) {
                return cacheByYear.get(year);
            }
        }
        List<SpcdeItem> holidays = fetchAllItemsForYear(year).stream()
                .filter(i -> "Y".equalsIgnoreCase(i.getIsHoliday()))
                .toList();
        synchronized (cacheByYear) {
            cacheByYear.put(year, holidays);
        }
        log.debug("공공데이터 특일정보 연도 {} 공휴일 {}건 로드", year, holidays.size());
        return holidays;
    }

    /**
     * 배치 전용: 해당 연도 전체 특일(휴일+기념일 등) 조회. 캐시 미사용.
     * 연말 1회 API 호출 후 DB 적재용
     */
    public List<SpcdeItem> fetchAllItemsForYear(int year) {
        if (properties.getServiceKey() == null || properties.getServiceKey().isBlank()) {
            log.warn("공공데이터 특일정보 API 키 미설정. application-local.yml의 app.public-data.spcde-info.service-key 확인 후 백엔드 재시작");
            return List.of();
        }
        List<SpcdeItem> all = new ArrayList<>();
        int pageNo = 1;
        while (true) {
            List<SpcdeItem> page = fetchPage(year, null, pageNo);
            if (page.isEmpty()) break;
            all.addAll(page);
            if (page.size() < ROWS_PER_PAGE) break;
            pageNo++;
        }
        return all;
    }

    /**
     * 해당 연·월 공휴일(공공기관 휴일) 목록 조회
     * 월 단위 조회 시 캐시 없이 호출(연도 캐시와 별도)
     */
    public List<SpcdeItem> getHolidaysForMonth(int year, int month) {
        if (properties.getServiceKey() == null || properties.getServiceKey().isBlank()) {
            return List.of();
        }
        String solMonth = String.format("%02d", month);
        List<SpcdeItem> items = fetchPage(year, solMonth, 1);
        return items.stream()
                .filter(i -> "Y".equalsIgnoreCase(i.getIsHoliday()))
                .toList();
    }

    /**
     * 해당 연도 공휴일 날짜만 집합으로 반환 (근무일 제외용)
     */
    public Set<LocalDate> getHolidayDatesForYear(int year) {
        List<SpcdeItem> list = getHolidaysForYear(year);
        Set<LocalDate> set = new HashSet<>();
        for (SpcdeItem item : list) {
            if (item.getLocdate() != null) {
                set.add(locdateToLocalDate(item.getLocdate()));
            }
        }
        return set;
    }

    private List<SpcdeItem> fetchPage(int year, String solMonth, int pageNo) {
        String url = buildUrl(year, solMonth, pageNo);
        try {
            String xml = restTemplate.getForObject(url, String.class);
            return parseItems(xml);
        } catch (Exception e) {
            log.warn("공공데이터 특일정보 API 호출 실패: year={}, month={}, pageNo={}, error={}",
                    year, solMonth, pageNo, e.getMessage());
            return List.of();
        }
    }

    private String buildUrl(int year, String solMonth, int pageNo) {
        String key = properties.getServiceKey();
        if (key == null || key.isBlank()) {
            log.warn("공공데이터 API 키가 비어 있음. app.public-data.spcde-info.service-key 확인");
        }
        String base = properties.getBaseUrl().replaceAll("/$", "") + OPERATION_GET_REST_DE_INFO;
        try {
            // 공공데이터포털: 인증키는 그대로 전달(Decode 키 사용 시 인코딩 불필요)
            String keyParam = key != null ? key : "";
            String q = base + "?serviceKey=" + keyParam
                    + "&pageNo=" + pageNo
                    + "&numOfRows=" + ROWS_PER_PAGE
                    + "&solYear=" + year
                    + "&_type=xml";
            if (solMonth != null && !solMonth.isBlank()) {
                q += "&solMonth=" + solMonth;
            }
            return q;
        } catch (Exception e) {
            throw new IllegalStateException("buildUrl failed", e);
        }
    }

    private List<SpcdeItem> parseItems(String xml) {
        if (xml == null || xml.isBlank()) return List.of();
        List<SpcdeItem> list = new ArrayList<>();
        Matcher itemMatcher = ITEM_PATTERN.matcher(xml);
        while (itemMatcher.find()) {
            String block = itemMatcher.group(1);
            String locdate = matchOne(LOCDATE_PATTERN, block);
            String dateName = matchOne(DATE_NAME_PATTERN, block);
            String isHoliday = matchOne(IS_HOLIDAY_PATTERN, block);
            if (locdate != null) {
                list.add(new SpcdeItem(locdate, dateName != null ? dateName : "", isHoliday != null ? isHoliday : "N"));
            }
        }
        return list;
    }

    private String matchOne(Pattern p, String block) {
        Matcher m = p.matcher(block);
        return m.find() ? m.group(1).trim() : null;
    }

    /** 배치 등에서 YYYYMMDD 문자열을 LocalDate로 변환할 때 사용 */
    public static LocalDate locdateToLocalDate(String locdate) {
        if (locdate == null || locdate.length() != 8) return null;
        int y = Integer.parseInt(locdate.substring(0, 4), 10);
        int m = Integer.parseInt(locdate.substring(4, 6), 10);
        int d = Integer.parseInt(locdate.substring(6, 8), 10);
        return LocalDate.of(y, m, d);
    }

    /** API 응답 한 건 (locdate=YYYYMMDD, dateName, isHoliday=Y/N) */
    @lombok.Getter
    public static class SpcdeItem {
        private final String locdate;
        private final String dateName;
        private final String isHoliday;

        public SpcdeItem(String locdate, String dateName, String isHoliday) {
            this.locdate = locdate;
            this.dateName = dateName;
            this.isHoliday = isHoliday;
        }
    }
}
