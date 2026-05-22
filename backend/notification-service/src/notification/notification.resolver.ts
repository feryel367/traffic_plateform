import { Resolver, Query, Mutation, Args, ResolveReference } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { Notification } from './entities/notification.entity';
import { JwtGuard } from '../guards/jwt.guard';
import { CurrentUser } from '../decorators/current-user.decorator';

@Resolver(() => Notification)
@UseGuards(JwtGuard)
export class NotificationResolver {
  constructor(private notificationService: NotificationService) {}

  @Query(() => [Notification])
  myNotifications(@CurrentUser() user: any) {
    return this.notificationService.findByUser(user.id);
  }

  @Mutation(() => Notification)
  markNotificationRead(@Args('id') id: string) {
    return this.notificationService.markRead(id);
  }

  @Mutation(() => Boolean)
  async markAllNotificationsRead(@CurrentUser() user: any) {
    await this.notificationService.markAllRead(user.id);
    return true;
  }

  @ResolveReference()
  resolveReference(ref: { __typename: string; id: string }) {
    return this.notificationService.findByUser(ref.id).then((n) => n[0]);
  }
}
