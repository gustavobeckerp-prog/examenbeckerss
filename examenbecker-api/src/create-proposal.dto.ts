import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class CreateProposalDto {
  @IsNumber()
  @Min(1)
  amount: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  coverLetter?: string;

  @IsUUID()
  projectId: string;

  @IsUUID()
  freelancerId: string;
}
