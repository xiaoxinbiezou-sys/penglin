/** 列表页（搜索 / 分类 / 地区）统一分页大小 */
export const LIST_PAGE_SIZE = 12;

export function paginateSlice<T>(items: T[], page: number, pageSize = LIST_PAGE_SIZE): T[] {
  const p = Math.max(1, page);
  const start = (p - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export function totalPages(length: number, pageSize = LIST_PAGE_SIZE): number {
  if (length <= 0) return 1;
  return Math.ceil(length / pageSize);
}
