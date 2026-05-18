import { Resolver, Query, Mutation, Args, ResolveReference } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { User, UserRole } from './entities/user.entity';
import { AuthResponse } from './dto/auth-response';
import { RegisterInput } from './dto/register.input';
import { LoginInput } from './dto/login.input';
import { JwtGuard } from './guards/jwt.guard';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './decorators/roles.decorator';
import { CurrentUser } from './decorators/current-user.decorator';

@Resolver(() => User)
export class AuthResolver {
  constructor(private authService: AuthService) {}

  // ── Public mutations ──────────────────────────────────────────────────────

  @Mutation(() => AuthResponse, { description: 'Register a new user' })
  register(@Args('input') input: RegisterInput) {
    return this.authService.register(input);
  }

  @Mutation(() => AuthResponse, { description: 'Login with email + password' })
  login(@Args('input') input: LoginInput) {
    return this.authService.login(input);
  }

  // ── Protected queries ─────────────────────────────────────────────────────

  @Query(() => User, { description: 'Get the currently logged-in user' })
  @UseGuards(JwtGuard)
  me(@CurrentUser() user: User) {
    return this.authService.findById(user.id);
  }

  @Query(() => [User], { description: 'List all users — ADMIN only' })
  @UseGuards(JwtGuard, RolesGuard)
  @Roles('ADMIN')
  users() {
    return this.authService.findAll();
  }
  
  
  @Mutation(() => User, { description: 'Update a user role — ADMIN only' })
  @UseGuards(JwtGuard, RolesGuard)
  @Roles('ADMIN')
  updateUserRole(
    @Args('userId') userId: string,
    @Args('role', { type: () => UserRole }) role: UserRole,
  ) {
    return this.authService.updateRole(userId, role);
  }

  // ── Apollo Federation: resolve User entity from other subgraphs ───────────
  @ResolveReference()
  resolveReference(ref: { __typename: string; id: string }) {
    return this.authService.findById(ref.id);
  }
}
