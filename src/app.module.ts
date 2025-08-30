import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { RolesModule } from './roles/roles.module';
import { PermissionsModule } from './permissions/permissions.module';
import { MoodLogModule } from './mood-log/mood-log.module';
import { SecurityModule } from './security/security.module';
import { ConsentModule } from './consent/consent.module';
import { AuditModule } from './audit/audit.module';
// postgresql://mani:M2ogc94pfn5p4yLbNG0MCwanVuJCbxcd@dpg-cupepupu0jms73bm4asg-a.oregon-postgres.render.com/ermdb_1bp9
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.getOrThrow('DB_HOST'),
        port: 5432,
        username: configService.getOrThrow('DB_USERNAME'),
        password: configService.getOrThrow('DB_PASSWORD'),
        database: configService.getOrThrow('DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: true,
        ssl: false
        
    }),
    inject: [ConfigService],
    }),
    UsersModule,
    AuthModule,
    RolesModule,
    PermissionsModule,
    MoodLogModule,
    SecurityModule,
    ConsentModule,
    AuditModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
