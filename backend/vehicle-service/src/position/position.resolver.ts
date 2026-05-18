import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PositionService } from './position.service';
import { Position } from './entities/position.entity';
import { CreatePositionInput } from './dto/create-position.input';
import { JwtGuard } from '../guards/jwt.guard';

@Resolver(() => Position)
@UseGuards(JwtGuard)
export class PositionResolver {
  constructor(private positionService: PositionService) {}

  // Mutation pour enregistrer une position GPS
  @Mutation(() => Position)
  recordPosition(@Args('input') input: CreatePositionInput) {
    return this.positionService.record(input);
  }

  // Query pour récupérer l’historique GPS
  @Query(() => [Position])
  positionHistory(
    @Args('vehicleId') vehicleId: string,
    @Args('limit', { type: () => Int, defaultValue: 50 }) limit: number,
  ) {
    return this.positionService.getHistory(vehicleId, limit);
  }

  // Query pour récupérer la dernière position
  @Query(() => Position, { nullable: true })
  latestPosition(@Args('vehicleId') vehicleId: string) {
    return this.positionService.getLatest(vehicleId);
  }
}
