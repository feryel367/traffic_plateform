import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateZoneInput, UpdateZoneDensityInput } from './dto/zone.input';
import { TrafficLevel } from '@prisma/client'; // ✅ Import de l’enum Prisma

@Injectable()
export class ZoneService {
  constructor(private prisma: PrismaService) {}

  // Créer une nouvelle zone
  create(input: CreateZoneInput) {
    return this.prisma.zone.create({
      data: { ...input, radius: input.radius ?? 500 },
    });
  }

  // Récupérer toutes les zones
  findAll() {
    return this.prisma.zone.findMany({ orderBy: { name: 'asc' } });
  }

  // Récupérer uniquement les zones congestionnées
  findCongested() {
    return this.prisma.zone.findMany({
      where: { level: { in: [TrafficLevel.HIGH, TrafficLevel.CRITICAL] } },
      orderBy: { density: 'desc' },
    });
  }

  // Récupérer une zone par ID
  async findById(id: string) {
    const zone = await this.prisma.zone.findUnique({ where: { id } });
    if (!zone) throw new NotFoundException(`Zone ${id} not found`);
    return zone;
  }

  // Mettre à jour la densité et calculer automatiquement le niveau
  updateDensity(input: UpdateZoneDensityInput) {
    let level: TrafficLevel;

    if (input.density < 30) {
      level = TrafficLevel.LOW;
    } else if (input.density < 60) {
      level = TrafficLevel.MODERATE;
    } else if (input.density < 85) {
      level = TrafficLevel.HIGH;
    } else {
      level = TrafficLevel.CRITICAL;
    }

    return this.prisma.zone.update({
      where: { id: input.zoneId },
      data: { density: input.density, level },
    });
  }

  // Supprimer une zone
  async delete(id: string) {
    await this.findById(id); // Vérifie que la zone existe
    return this.prisma.zone.delete({ where: { id } });
  }
}
