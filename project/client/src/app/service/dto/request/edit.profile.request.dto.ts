export interface EditProfileRequestDto {
    readonly name: string | null;
    readonly surname: string | null;
    readonly birthDate: Date | null;
    readonly phone: string | null;
}