import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { Directive } from '@nestjs/graphql';
import { Position } from '../../position/entities/position.entity';

export enum VehicleType {
  CAR = 'CAR', TRUCK = 'TRUCK', BUS = 'BUS',
  MOTORCYCLE = 'MOTORCYCLE', EMERGENCY = 'EMERGENCY',
}
registerEnumType(VehicleType, { name: 'VehicleType' });

@ObjectType()
@Directive('@key(fields: "id")')
export class Vehicle {
  @Field(() => ID) id: string;
  @Field() plateNumber: string;
  @Field(() => VehicleType) type: VehicleType;
  @Field() ownerId: string;
  @Field() createdAt: Date;

  @Field(() => [Position], { nullable: true })
  positions?: Position[];
}
