import { InputType, Field, Int, Float } from '@nestjs/graphql';
import { IsString, IsNumber, Min, Max, IsOptional } from 'class-validator';

@InputType()
export class CreateZoneInput {
  @Field()
  @IsString()
  name: string;

  @Field(() => Float)
  @IsNumber()
  latitude: number;

  @Field(() => Float)
  @IsNumber()
  longitude: number;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(100)
  @Max(2000)
  radius?: number;
}

@InputType()
export class UpdateZoneDensityInput {
  @Field()
  @IsString()
  zoneId: string;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  @Max(100)
  density: number;
}