import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { IncidentService } from './incident.service';
import { IncidentResolver } from './incident.resolver';

@Module({
  imports: [PrismaModule],
  providers: [IncidentService, IncidentResolver],
})
export class IncidentModule {}
