import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsEnum, IsNotEmpty, MinLength, IsOptional } from 'class-validator';
import { IncidentType, IncidentStatus } from '../entities/incident.entity';

@InputType()
export class CreateIncidentInput {
  @Field(() => IncidentType)
  @IsEnum(IncidentType, { message: 'Invalid incident type' })
  type: IncidentType;

  @Field()
  @IsString()
  @MinLength(10, { message: 'Description must be at least 10 characters' })
  description: string;

  @Field()
  @IsString()
  @IsNotEmpty({ message: 'Zone ID is required' })
  zoneId: string;

  @Field(() => IncidentStatus, { nullable: true })
  @IsOptional()                                    // ← cette ligne manquait
  @IsEnum(IncidentStatus, { message: 'Invalid status' })
  status?: IncidentStatus;
}

@InputType()
export class UpdateIncidentStatusInput {
  @Field()
  @IsString()
  @IsNotEmpty({ message: 'Incident ID is required' })
  incidentId: string;

  @Field(() => IncidentStatus)
  @IsEnum(IncidentStatus, { message: 'Invalid status' })
  status: IncidentStatus;
}