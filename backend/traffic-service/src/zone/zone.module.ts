import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ZoneService } from './zone.service';
import { ZoneResolver } from './zone.resolver';

@Module({
  imports: [PrismaModule],
  providers: [ZoneService, ZoneResolver],
})
export class ZoneModule {}
