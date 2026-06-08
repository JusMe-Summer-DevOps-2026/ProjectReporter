import { Controller, Get } from '@nestjs/common';

@Controller('demo')
export class DemoController {
  @Get()
  healthcheck(): { message: string } {
    return { message: 'API is healthy' };
  }
}
