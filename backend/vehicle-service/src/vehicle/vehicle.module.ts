import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { VehicleService } from './vehicle.service';
import { VehicleResolver } from './vehicle.resolver';

@Module({
  imports: [PrismaModule],
  providers: [VehicleService, VehicleResolver],
})
export class VehicleModule {}
