import { Module } from '@nestjs/common';
import { AuthModule } from '../auth.module';
import { ProjectsModule } from '../projects.module';
import { ProposalsController } from '../proposals.controller';
import { PrismaService } from './prisma.service';
import { SupabaseService } from '../supabase.service';

@Module({
  imports: [AuthModule, ProjectsModule],
  controllers: [ProposalsController],
  providers: [PrismaService, SupabaseService],
})
export class AppModule {}
