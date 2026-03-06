import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { ClientesService } from './cliente.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { ClienteDto } from './dto/clienteDto';

@Controller('categorias')
export class ClientesController {
  constructor(private readonly clientesservice: ClientesService) {}

  @Get()
findAll() { return this.clientesservice.getAll(); }

@Post()
create(@Body() dto: ClienteDto) { return this.clientesservice.createCliente(dto); }

@Put(':id')
update(@Param('id') id: string, @Body() dto: ClienteDto) { 
  return this.clientesservice.updateCliente(+id, dto); 
}
@Delete(':id')
remove(@Param('id') id: string) { 
  return this.clientesservice.deleteCliente(+id); 
}
}