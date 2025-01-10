export interface StandardErrorResponse {
    readonly error: {
        readonly errorClass: string;
        readonly errorMessage: string;
        readonly status: string;
        readonly message: string;
        readonly timestamp: Date;
    }
}