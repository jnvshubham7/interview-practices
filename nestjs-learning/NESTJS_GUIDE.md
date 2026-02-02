# NestJS Learning Backend - Complete Guide

## 🎯 Overview

This is a comprehensive NestJS backend application demonstrating all major concepts, patterns, and best practices.

## 📁 Project Structure

```
src/
├── main.ts                    # Application entry point
├── app.module.ts              # Root module
├── app.controller.ts          # Root controller
├── app.service.ts             # Root service
│
├── users/                     # User feature module
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   └── update-user.dto.ts
│   ├── entities/
│   │   └── user.entity.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
│
├── posts/                     # Posts feature module
│   ├── dto/
│   │   └── create-post.dto.ts
│   ├── entities/
│   │   └── post.entity.ts
│   ├── posts.controller.ts
│   ├── posts.service.ts
│   └── posts.module.ts
│
├── concepts/                  # Concepts demonstration module
│   ├── concepts.controller.ts
│   └── concepts.module.ts
│
└── common/                    # Shared utilities
    ├── guards/
    │   └── auth.guard.ts
    ├── interceptors/
    │   └── custom.interceptors.ts
    ├── middleware/
    │   └── custom.middleware.ts
    ├── decorators/
    │   └── custom.decorators.ts
    ├── filters/
    │   └── http-exception.filter.ts
    └── pipes/
        └── custom-pipes.ts
```

## 🔑 Core Concepts

### 1. Controllers

**What:** Handle HTTP requests and return responses.

**File:** `users/users.controller.ts`

```typescript
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }
}
```

**Key Points:**
- `@Controller('users')` - Sets the route prefix
- `@Get()`, `@Post()`, `@Put()`, `@Delete()` - HTTP method decorators
- `@Body()`, `@Param()`, `@Query()` - Extract request data
- `@HttpCode()` - Set response status code

### 2. Services

**What:** Contain business logic and data access code.

**File:** `users/users.service.ts`

```typescript
@Injectable()
export class UsersService {
  create(createUserDto: CreateUserDto): User {
    // Business logic here
  }

  findAll(): User[] {
    // More business logic
  }
}
```

**Key Points:**
- `@Injectable()` - Makes class available for dependency injection
- Pure business logic - no HTTP concerns
- Reusable across controllers
- Testable in isolation

### 3. Modules

**What:** Organize related controllers and services.

**File:** `users/users.module.ts`

```typescript
@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Available to other modules
})
export class UsersModule {}
```

**Key Points:**
- `imports` - Import other modules
- `controllers` - Declare controllers
- `providers` - Register services
- `exports` - Make available to other modules

### 4. DTOs (Data Transfer Objects)

**What:** Define the shape of incoming/outgoing data.

**File:** `users/dto/create-user.dto.ts`

```typescript
export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(2)
  firstName: string;
}
```

**Key Points:**
- Class-validator decorators for validation
- Automatically validated by ValidationPipe
- Type safety with TypeScript
- Request/response contract

### 5. Guards

**What:** Control whether requests reach handlers (authentication/authorization).

**File:** `common/guards/auth.guard.ts`

```typescript
@Injectable()
export class JwtGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization;
    
    if (!token) {
      throw new UnauthorizedException('No token');
    }
    
    return true;
  }
}
```

**Usage:**
```typescript
@Get('protected')
@UseGuards(JwtGuard)
protectedRoute() {
  // Only accessible with valid token
}
```

**Execution Order:**
```
Request → Middleware → Guards → Pipes → Handler
```

### 6. Interceptors

**What:** Hook into request/response lifecycle for transformation/logging.

**File:** `common/interceptors/custom.interceptors.ts`

```typescript
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    console.log('Request incoming');
    
    return next.handle().pipe(
      tap((data) => console.log('Response:', data))
    );
  }
}
```

**Use Cases:**
- Logging requests/responses
- Response transformation
- Caching
- Error handling
- Performance monitoring

### 7. Middleware

**What:** Execute before route handlers for request processing.

**File:** `common/middleware/custom.middleware.ts`

```typescript
@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization;
    req.user = validateToken(token);
    next();
  }
}
```

**Applied in Module:**
```typescript
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*');
  }
}
```

### 8. Exception Filters

**What:** Catch and format exceptions.

**File:** `common/filters/http-exception.filter.ts`

```typescript
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    const status = exception.getStatus();
    
    response.status(status).json({
      statusCode: status,
      message: exception.message,
    });
  }
}
```

### 9. Pipes

**What:** Validate and transform data.

**File:** `common/pipes/custom-pipes.ts`

```typescript
@Injectable()
export class ParseIntPipe implements PipeTransform<string, number> {
  transform(value: string): number {
    const int = parseInt(value, 10);
    if (isNaN(int)) {
      throw new BadRequestException('Invalid integer');
    }
    return int;
  }
}
```

**Usage:**
```typescript
@Get(':id')
findOne(@Param('id', ParseIntPipe) id: number) {
  // id is automatically converted to number
}
```

### 10. Custom Decorators

**What:** Reduce boilerplate and improve code readability.

**File:** `common/decorators/custom.decorators.ts`

```typescript
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
```

**Usage:**
```typescript
@Get()
getSomething(@CurrentUser() user: any) {
  console.log(user.id);
}
```

## 🚀 Request Lifecycle

Complete flow of a request through the application:

```
1. Client sends HTTP request
   ↓
2. Global Middleware executes (RequestLoggingMiddleware)
   ↓
3. Module Middleware executes
   ↓
4. Guards verify (JwtGuard)
   ↓
5. Interceptors (request phase) - LoggingInterceptor
   ↓
6. Pipes validate and transform (@Body() validation)
   ↓
7. Route Handler executes (controller method)
   ↓
8. Interceptors (response phase)
   ↓
9. Response sent to client
```

## 📚 API Endpoints

### Users

```
GET    /users              - Get all users
GET    /users/:id          - Get specific user
GET    /users/:id/profile  - Get user profile
POST   /users              - Create user (require auth)
PUT    /users/:id          - Update user (require auth)
DELETE /users/:id          - Delete user (require auth)
```

### Posts

```
GET    /posts              - Get all posts
GET    /posts/trending     - Get trending posts
GET    /posts/:id          - Get specific post
GET    /posts/:id/comments - Get post comments
POST   /posts              - Create post (require auth)
PUT    /posts/:id          - Update post (require auth)
DELETE /posts/:id          - Delete post (require auth)
```

### Concepts

```
GET /concepts/decorators      - Custom decorators demo
GET /concepts/protected       - Protected route (require auth)
GET /concepts/admin-only      - Admin-only route
GET /concepts/di-example      - Dependency injection
GET /concepts/middleware-info - Middleware explanation
GET /concepts/pipes           - Pipes explanation
GET /concepts/interceptors    - Interceptors explanation
POST /concepts/lifecycle      - Complete lifecycle demo
```

## 🔐 Authentication

**Token Format:** `Authorization: Bearer <token>`

**Example:** 
```bash
curl -H "Authorization: Bearer eyJhbGc..." http://localhost:3000/users
```

In this learning app, any Bearer token passes validation. In production, validate JWT tokens properly.

## ✅ Validation

All DTOs are validated automatically using class-validator decorators:

```typescript
@IsEmail()      // Validates email format
@IsString()     // Validates string type
@MinLength(n)   // Minimum string length
@MaxLength(n)   // Maximum string length
@IsOptional()   // Field is optional
@IsArray()      // Validates array type
@IsNumber()     // Validates number type
```

## 💾 Data Persistence

Currently uses in-memory storage for learning purposes. 

**To connect to a real database:**

1. Install TypeORM: `npm install @nestjs/typeorm typeorm`
2. Configure in app.module.ts
3. Replace entities with @Entity() decorated classes
4. Use TypeORM repositories instead of in-memory arrays

## 🧪 Testing

NestJS has built-in testing support with Jest:

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🔧 Configuration

Environment variables can be managed using:

```bash
npm install @nestjs/config
```

Create `.env` file:
```
DATABASE_URL=postgres://localhost/nestjs
JWT_SECRET=your_secret_key
PORT=3000
```

## 📊 Advanced Patterns

### Dependency Injection

Services are injected via constructor:

```typescript
constructor(
  private readonly usersService: UsersService,
  private readonly postsService: PostsService,
) {}
```

NestJS handles:
- Instantiation
- Singleton management
- Lifecycle management

### Repository Pattern

Services access data through repositories:

```typescript
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}
}
```

### Nested Routes

Group related resources:

```typescript
@Controller('users/:userId/posts')
export class UserPostsController {
  @Get()
  findUserPosts(@Param('userId') userId: string) {
    // Get posts by user
  }
}
```

## 🎓 Learning Path

1. **Start with:** `/users` - Basic CRUD operations
2. **Learn Guards:** Add `@UseGuards(JwtGuard)` to routes
3. **Explore Interceptors:** Check logging and response transformation
4. **Study Pipes:** Validate request data with DTOs
5. **Understand Modules:** See how features are organized
6. **Try Decorators:** Use custom decorators to reduce code
7. **Handle Errors:** Study exception filters
8. **Advanced:** Implement caching, rate limiting, etc.

## 📝 Best Practices

1. **Single Responsibility:** Each class has one reason to change
2. **Dependency Injection:** Use constructor injection
3. **Error Handling:** Always catch and format exceptions
4. **Validation:** Use DTOs and validators
5. **Security:** Validate all inputs, use JWT for auth
6. **Testing:** Write unit and integration tests
7. **Documentation:** Comment complex logic
8. **Code Organization:** Group related features in modules

## 🚀 Running the Application

```bash
# Install dependencies
npm install

# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

Visit: http://localhost:3000

## 📖 Additional Resources

- [NestJS Official Docs](https://docs.nestjs.com)
- [NestJS GitHub](https://github.com/nestjs/nest)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev/)

---

Happy Learning! 🎉
