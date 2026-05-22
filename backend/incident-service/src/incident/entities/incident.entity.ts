import { ObjectType, Field, ID, registerEnumType, Directive } from '@nestjs/graphql';

export enum IncidentType {
  ACCIDENT = 'ACCIDENT',
  TRAVAUX = 'TRAVAUX',
  ROUTE_FERMEE = 'ROUTE_FERMEE',
  EMBOUTEILLAGE = 'EMBOUTEILLAGE',
}

export enum IncidentStatus {
  SIGNALE = 'SIGNALE',
  EN_COURS = 'EN_COURS',
  RESOLU = 'RESOLU',
}

registerEnumType(IncidentType, { name: 'IncidentType' });
registerEnumType(IncidentStatus, { name: 'IncidentStatus' });

@ObjectType()
@Directive('@key(fields: "id")')
export class Incident {
  @Field(() => ID)
  id: string;

  @Field(() => IncidentType)
  type: IncidentType;

  @Field(() => IncidentStatus)
  status: IncidentStatus;

  @Field()
  description: string;

  @Field()
  zoneId: string;

  @Field()
  reporterId: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
