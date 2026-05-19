import { ObjectType, Field, ID, Int, registerEnumType } from '@nestjs/graphql';
import { Directive, Float } from '@nestjs/graphql';

export enum TrafficLevel {
  LOW = 'LOW', MODERATE = 'MODERATE', HIGH = 'HIGH', CRITICAL = 'CRITICAL',
}
registerEnumType(TrafficLevel, { name: 'TrafficLevel' });

@ObjectType()
@Directive('@key(fields: "id")')
export class Zone {
  @Field(() => ID) id: string;
  @Field() name: string;
  @Field(() => Int) density: number;
  @Field(() => TrafficLevel) level: TrafficLevel;
  @Field(() => Float) latitude: number;
  @Field(() => Float) longitude: number;
  @Field(() => Float) radius: number;
  @Field() createdAt: Date;
  @Field() updatedAt: Date;
}
