import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProjectModule } from './project/project.module';
import { DemoController } from './demo/demo.controller';
import { DemoModule } from './demo/demo.module';

@Module({
  imports: [ProjectModule, DemoModule],
  controllers: [AppController, DemoController],
  providers: [AppService],
})
export class AppModule {}
