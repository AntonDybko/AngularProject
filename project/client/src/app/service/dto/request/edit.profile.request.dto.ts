export interface EditProfileRequestDto {
    name: string | null;
    surname: string | null;
    birthDate: Date | null;
    phone: string | null;
}