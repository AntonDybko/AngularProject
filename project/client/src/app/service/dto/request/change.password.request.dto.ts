export interface ChangePasswordRequestDto {
    readonly currentPassword: string;
    readonly newPassword: string;
}