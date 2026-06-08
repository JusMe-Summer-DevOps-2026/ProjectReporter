import { Controller, Get, Post } from '@nestjs/common';

@Controller('project')
export class ProjectController {
  @Post()
  createProject(): { message: string } {
    // Logic to create a project
    return { message: 'Project created successfully' };
  }

  @Get()
  getProject(): { message: string } {
    // Logic to get a project
    return { message: 'Project retrieved successfully' };
  }
}
