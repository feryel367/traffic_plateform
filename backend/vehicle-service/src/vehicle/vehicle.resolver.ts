import { Resolver, Query, Mutation, Args, ResolveReference, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { Vehicle } from './entities/vehicle.entity';
import { CreateVehicleInput } from './dto/create-vehicle.input';
import { JwtGuard } from '../guards/jwt.guard';
import { CurrentUser } from '../decorators/current-user.decorator';
import { Position } from '../position/entities/position.entity';

@Resolver(() => Vehicle)
@UseGuards(JwtGuard)
export class VehicleResolver {
  constructor(private vehicleService: VehicleService) {}

  @Mutation(() => Vehicle)
  createVehicle(@Args('input') input: CreateVehicleInput, @CurrentUser() user: any) {
    return this.vehicleService.create(input, user.id);
  }

  @Query(() => Vehicle, { nullable: true })
  vehicle(@Args('id') id: string) {
    return this.vehicleService.findById(id);
  }

  @Query(() => [Vehicle])
  vehicles() {
    return this.vehicleService.findAll();
  }

  @Query(() => [Vehicle])
  myVehicles(@CurrentUser() user: any) {
    return this.vehicleService.findByOwner(user.id);
  }

  @Mutation(() => Vehicle)
  deleteVehicle(@Args('id') id: string) {
    return this.vehicleService.delete(id);
  }

  @ResolveReference()
  resolveReference(ref: { __typename: string; id: string }) {
    return this.vehicleService.findById(ref.id);
  }

  // 🔹 Ajout : exposer l’historique GPS
  @ResolveField(() => [Position])
  positions(@Parent() vehicle: Vehicle) {
    return this.vehicleService.getPositions(vehicle.id, 50);
  }
}
