export interface FilterRequestDto {
    title: string | null;
    onlyRecent: boolean | null;
    author: string | null;
    minPrice: number | null;
    minPublishingDate: string | null;
    maxPublishingDate: string | null;
}