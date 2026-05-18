import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsEnum, IsNotEmpty } from 'class-validator';
import { VehicleType } from '../entities/vehicle.entity';

@InputType()
export class CreateVehicleInput {
  @Field()
  @IsString()
  @IsNotEmpty({ message: 'Plate number is required' })
  plateNumber: string;

  @Field(() => VehicleType)
  @IsEnum(VehicleType, { message: 'Invalid vehicle type' })
  type: VehicleType;
}
