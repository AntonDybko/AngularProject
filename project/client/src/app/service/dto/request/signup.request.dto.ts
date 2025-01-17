export interface SignUpRequestDto {
  readonly email: string;
  readonly name: string;
  readonly surname: string;
  readonly birthDate: string;
  readonly phone: string;
  readonly password: string;
}