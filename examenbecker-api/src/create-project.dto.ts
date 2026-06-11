import { IsNotEmpty, IsNumberString, IsString, IsUUID } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsNumberString({}, { message: 'El presupuesto debe ser un valor numérico' })
  budget!: string;

  @IsUUID('4', { message: 'El ID del cliente debe ser un UUID válido' })
  clientId!: string;
}