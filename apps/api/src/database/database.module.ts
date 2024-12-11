import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { Connection } from './connection';

@Global()
@Module({
  providers: [DatabaseService, Connection],
  exports: [DatabaseService, Connection],
})
export class DatabaseModule {}
