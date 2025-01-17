export interface FilterAndSortRequestDto {
    readonly filterRequest: {
        readonly title: string | null;
        readonly onlyRecent: boolean | null;
        readonly author: string | null;
        readonly minPrice: number | null;
    },
    readonly sortRequest: {
        readonly title: boolean | null;
        readonly author: boolean | null;
        readonly price: boolean | null;
        readonly publishingDate: boolean | null;
    }
}