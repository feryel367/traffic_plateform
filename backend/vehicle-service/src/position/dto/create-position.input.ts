import { InputType, Field, Float } from '@nestjs/graphql';
import { IsUUID, IsNumber, Min, Max } from 'class-validator';

@InputType()
export class CreatePositionInput {
  @Field()
  @IsUUID('4', { message: 'Vehicle ID must be a valid UUID' })
  vehicleId: string;

  @Field(() => Float)
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude: number;

  @Field(() => Float)
  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude: number;
}
