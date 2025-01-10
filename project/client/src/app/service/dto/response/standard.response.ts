export interface StandardizedResponse<T> {
    readonly data: T | null;
    readonly status: number;
    readonly message: string;
    readonly timestamp: string;
    readonly errorClass?: string;
    readonly errorMessage?: string;
}