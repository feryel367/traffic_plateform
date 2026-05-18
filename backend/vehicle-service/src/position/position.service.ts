import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePositionInput } from './dto/create-position.input';

@Injectable()
export class PositionService {
  constructor(private prisma: PrismaService) {}

  // Enregistrer une nouvelle position GPS
  record(input: CreatePositionInput) {
    return this.prisma.position.create({ data: input });
  }

  // Récupérer l’historique des positions (limité à N)
  getHistory(vehicleId: string, limit = 50) {
    return this.prisma.position.findMany({
      where: { vehicleId },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  }

  // Récupérer la dernière position
  async getLatest(vehicleId: string) {
    return this.prisma.position.findFirst({
      where: { vehicleId },
      orderBy: { timestamp: 'desc' },
    });
  }
}
