import { Injectable } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { NotFoundException } from '@nestjs/common';
import { Cliente } from './modelo/cliente';
import { ClienteDto } from './dto/clienteDto';

@Injectable()
export class ClientesService {
  private clientes: Cliente[] = [];

  getAll() { return this.clientes; }

  createCliente(dto: ClienteDto) {
    const nuevo: Cliente = { id: this.clientes.length + 1, ...dto };
    this.clientes.push(nuevo);
    return nuevo;
  }

  updateCliente(id: number, dto: ClienteDto) {
    const index = this.clientes.findIndex(c => c.id === id);
    if (index === -1) throw new NotFoundException('Cliente no encontrado');
    this.clientes[index] = { id, ...dto };
    return this.clientes[index];
  }

  deleteCliente(id: number) {
    const index = this.clientes.findIndex(c => c.id === id);
    if (index === -1) throw new NotFoundException();
    this.clientes.splice(index, 1);
  }
}