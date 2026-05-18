import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PositionService } from './position.service';
import { PositionResolver } from './position.resolver';

@Module({
  imports: [PrismaModule],
  providers: [PositionService, PositionResolver],
})
export class PositionModule {}
