import { Controller, Post, Get, Body, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { SupabaseService } from './supabase.service';
import { PrismaService } from './src/prisma.service';
import { CreateProjectDto } from './src/create-project.dto';

@Controller('projects')
export class ProjectsController {
  constructor(
    private readonly supabaseService: SupabaseService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  async getAllProjects() {
    return this.prisma.project.findMany({
      where: { status: 'OPEN' },
      include: { client: { select: { name: true, email: true } } },
    });
  }

  @Post('publish')
  @UseInterceptors(FileInterceptor('file'))
  async createProject(
    @Body() projectData: CreateProjectDto,
    @UploadedFile() file: any,
  ) {
    let fileUrl: string | null = null;

    // Si hay un archivo (foto o documento), se sube a Supabase Storage
    if (file) {
      fileUrl = await this.supabaseService.uploadFile(file);
    }

    // Guardar en PostgreSQL vía Prisma
    const project = await this.prisma.project.create({
      data: {
        title: projectData.title,
        description: projectData.description,
        budget: parseFloat(projectData.budget),
        category: projectData.category,
        skills: projectData.skills ?? [],
        clientId: projectData.clientId,
        fileUrl: fileUrl,
        status: 'OPEN',
      },
    });

    return {
      message: 'Proyecto publicado con éxito',
      project,
    };
  }
}