import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { NotificationService } from './notification.service';

// This REST endpoint is called by n8n after an incident is created
// n8n workflow: incident webhook → POST /notifications/webhook
@Controller('notifications')
export class NotificationController {
  constructor(private notificationService: NotificationService) {}

  @Post('webhook')
  @HttpCode(200)
  async receiveFromN8n(@Body() body: { message: string; userId: string; incidentId?: string }) {
    // n8n sends the notification payload; we store it in the database
    const notification = await this.notificationService.create(
      body.message,
      body.userId,
      body.incidentId,
    );
    console.log(`Notification created for user ${body.userId}: ${body.message}`);
    return { success: true, notificationId: notification.id };
  }
}
