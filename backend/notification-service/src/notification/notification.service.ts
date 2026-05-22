import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationService {
  constructor(private prisma: PrismaService) {}

  // Called by the REST controller when n8n sends a webhook
  create(message: string, userId: string, incidentId?: string) {
    return this.prisma.notification.create({
      data: { message, userId, incidentId },
    });
  }

  // Get all notifications for a user, unread first
  findByUser(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: [{ isRead: 'asc' }, { createdAt: 'desc' }],
    });
  }

  // Mark a notification as read
  markRead(id: string) {
    return this.prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
  }

  // Mark all notifications read for a user
  markAllRead(userId: string) {
    return this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });
  }
}
