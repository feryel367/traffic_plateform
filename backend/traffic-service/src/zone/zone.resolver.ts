import { Resolver, Query, Mutation, Args, ResolveReference } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ZoneService } from './zone.service';
import { Zone } from './entities/zone.entity';
import { CreateZoneInput, UpdateZoneDensityInput } from './dto/zone.input';
import { JwtGuard } from '../guards/jwt.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';

@Resolver(() => Zone)
@UseGuards(JwtGuard) // toutes les requêtes nécessitent un JWT valide
export class ZoneResolver {
  constructor(private zoneService: ZoneService) {}

  // Récupérer toutes les zones
  @Query(() => [Zone])
  trafficZones() {
    return this.zoneService.findAll();
  }

  // Récupérer une zone par ID
  @Query(() => Zone)
  zone(@Args('id') id: string) {
    return this.zoneService.findById(id);
  }

  // Récupérer uniquement les zones congestionnées
  @Query(() => [Zone])
  congestedZones() {
    return this.zoneService.findCongested();
  }

  // Créer une zone (ADMIN uniquement)
  @Mutation(() => Zone)
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  createZone(@Args('input') input: CreateZoneInput) {
    return this.zoneService.create(input);
  }

  // Mettre à jour la densité d’une zone
  @Mutation(() => Zone)
  updateZoneDensity(@Args('input') input: UpdateZoneDensityInput) {
    return this.zoneService.updateDensity(input);
  }

  // Supprimer une zone (ADMIN uniquement)
  @Mutation(() => Zone)
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  deleteZone(@Args('id') id: string) {
    return this.zoneService.delete(id);
  }

  // Federation support
  @ResolveReference()
  resolveReference(ref: { __typename: string; id: string }) {
    return this.zoneService.findById(ref.id);
  }
}
