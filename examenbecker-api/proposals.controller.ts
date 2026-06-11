import { Controller, Post, Body } from '@nestjs/common';
import { PrismaService } from './src/prisma.service';
import { CreateProposalDto } from './src/create-proposal.dto';

@Controller('proposals')
export class ProposalsController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('send')
  async sendProposal(
    @Body() proposalData: CreateProposalDto,
  ) {
    const proposal = await this.prisma.proposal.create({
      data: {
        amount: proposalData.amount,
        coverLetter: proposalData.coverLetter ?? 'Propuesta enviada desde la plataforma.',
        projectId: proposalData.projectId,
        freelancerId: proposalData.freelancerId,
      },
    });
    return {
      message: 'Propuesta enviada correctamente',
      proposal,
    };
  }
}