import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIncidentInput, UpdateIncidentStatusInput } from './dto/incident.input';
import axios from 'axios';

@Injectable()
export class IncidentService {
  constructor(private prisma: PrismaService) {}

  async create(input: CreateIncidentInput, reporterId: string) {
    const incident = await this.prisma.incident.create({
      data: { ...input, reporterId },
    });

    // Fire-and-forget webhook to n8n — does NOT block the response
    this.notifyN8n(incident).catch((err) =>
      console.error('n8n webhook failed (non-critical):', err.message),
    );

    return incident;
  }

  findAll() {
    return this.prisma.incident.findMany({ orderBy: { createdAt: 'desc' } });
  }

  findByZone(zoneId: string) {
    return this.prisma.incident.findMany({ where: { zoneId }, orderBy: { createdAt: 'desc' } });
  }
  
  async findByReporter(reporterId: string) {
  return this.prisma.incident.findMany({
    where: { reporterId },
  });
}

  async findById(id: string) {
    const incident = await this.prisma.incident.findUnique({ where: { id } });
    if (!incident) throw new NotFoundException(`Incident ${id} not found`);
    return incident;
  }

  updateStatus(input: UpdateIncidentStatusInput) {
    return this.prisma.incident.update({
      where: { id: input.incidentId },
      data: { status: input.status },
    });
  }

  // Send incident data to n8n webhook → n8n triggers notification workflow
  private async notifyN8n(incident: any) {
    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    if (!webhookUrl) return;
    await axios.post(webhookUrl, {
      incidentId: incident.id,
      type: incident.type,
      description: incident.description,
      zoneId: incident.zoneId,
      reporterId: incident.reporterId,
      createdAt: incident.createdAt,
    });
  }
}
