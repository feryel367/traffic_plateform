import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleInput } from './dto/create-vehicle.input';

@Injectable()
export class VehicleService {
  constructor(private prisma: PrismaService) {}

  create(input: CreateVehicleInput, ownerId: string) {
    return this.prisma.vehicle.create({ data: { ...input, ownerId } });
  }

  findAll() {
    return this.prisma.vehicle.findMany({ orderBy: { createdAt: 'desc' } });
  }

  findByOwner(ownerId: string) {
    return this.prisma.vehicle.findMany({ where: { ownerId } });
  }

  async findById(id: string) {
    const vehicle = await this.prisma.vehicle.findUnique({ where: { id } });
    if (!vehicle) throw new NotFoundException(`Vehicle ${id} not found`);
    return vehicle;
  }

  async delete(id: string) {
    await this.findById(id);
    return this.prisma.vehicle.delete({ where: { id } });
  }

  async getPositions(vehicleId: string, limit = 50) {
    return this.prisma.position.findMany({
      where: { vehicleId },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  }
}