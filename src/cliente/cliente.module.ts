import { Module } from '@nestjs/common';
import { ClientesService } from './cliente.service';
import { ClientesController } from './cliente.controller';

@Module({
  controllers: [ClientesController],
  providers: [ClientesService],
})
export class ClienteModule {}
