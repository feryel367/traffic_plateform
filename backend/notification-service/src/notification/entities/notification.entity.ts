import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Directive } from '@nestjs/graphql';

@ObjectType()
@Directive('@key(fields: "id")')
export class Notification {
  @Field(() => ID) id: string;
  @Field() message: string;
  @Field() isRead: boolean;
  @Field() userId: string;
  @Field({ nullable: true }) incidentId?: string;
  @Field() createdAt: Date;
}
