import { Resolver, Query, Mutation, Args, ResolveReference } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { IncidentService } from './incident.service';
import { Incident } from './entities/incident.entity';
import { CreateIncidentInput, UpdateIncidentStatusInput } from './dto/incident.input';
import { JwtGuard } from '../guards/jwt.guard';
import { CurrentUser } from '../decorators/current-user.decorator';

@Resolver(() => Incident)
@UseGuards(JwtGuard)
export class IncidentResolver {
  constructor(private incidentService: IncidentService) {}

  @Mutation(() => Incident)
  createIncident(@Args('input') input: CreateIncidentInput, @CurrentUser() user: any) {
    return this.incidentService.create(input, user.id);
  }

  @Query(() => [Incident]) incidents() { return this.incidentService.findAll(); }

  @Query(() => [Incident])
  incidentsByZone(@Args('zoneId') zoneId: string) {
    return this.incidentService.findByZone(zoneId);
  }
  
  @Query(() => [Incident])
incidentsByReporter(@Args('reporterId') reporterId: string) {
  return this.incidentService.findByReporter(reporterId);
}


 @Mutation(() => Incident)
updateIncidentStatus(
  @Args('input', { type: () => UpdateIncidentStatusInput })
  input: UpdateIncidentStatusInput,
) {
  return this.incidentService.updateStatus(input);
}


  @ResolveReference()
  resolveReference(ref: { __typename: string; id: string }) {
    return this.incidentService.findById(ref.id);
  }
}
