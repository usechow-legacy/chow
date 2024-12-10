import { Global, Module } from '@nestjs/common';
import { MediaController } from './media.controller';
import { MediaService } from './media.service';
import { FastifyMulterModule } from '@nest-lab/fastify-multer';

@Global()
@Module({
  imports: [FastifyMulterModule],
  controllers: [MediaController],
  providers: [MediaService],
  exports: [MediaService],
})
export class MediaModule {}
