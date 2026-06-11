import { IsNotEmpty, IsNumber, IsUUID, Min } from 'class-validator';

export class CreateProposalDto {
  @IsNumber()
  @Min(1)
  amount: number;

  @IsUUID()
  projectId: string;

  @IsUUID()
  freelancerId: string;
}