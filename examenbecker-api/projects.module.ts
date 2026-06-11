import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller';
import { SupabaseService } from './supabase.service';
import { PrismaService } from './src/prisma.service';

@Module({
  controllers: [ProjectsController],
  providers: [SupabaseService, PrismaService],
})
export class ProjectsModule {}