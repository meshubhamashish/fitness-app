import { Global, Module } from '@nestjs/common';
import { JsonStorageService } from './json-storage.service';

/**
 * Global module so JsonStorageService can be injected anywhere without
 * re-importing it in every feature module.
 */
@Global()
@Module({
  providers: [JsonStorageService],
  exports: [JsonStorageService],
})
export class StorageModule {}
