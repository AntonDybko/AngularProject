export interface FilterRequestDto {
    readonly title: string | null;
    readonly onlyRecent: boolean | null;
    readonly author: string | null;
    readonly minPrice: number | null;
}