import { Injectable } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { NotFoundException } from '@nestjs/common';
import { Producto } from './model/producto';
import { ProductoDto } from './dto/productoDto';

@Injectable()
export class ProductosService {
  private productos: Producto[] = [];

  getAll() { return this.productos; }

  createProducto(dto: ProductoDto) {
    const nuevo: Producto = { id: this.productos.length + 1, ...dto };
    this.productos.push(nuevo);
    return nuevo;
  }

  updateProducto(id: number, dto: ProductoDto) {
    const index = this.productos.findIndex(p => p.id === id);
    if (index === -1) throw new NotFoundException('Producto no encontrado');
    this.productos[index] = { id, ...dto };
    return this.productos[index];
  }

  deleteProducto(id: number) {
    const index = this.productos.findIndex(p => p.id === id);
    if (index === -1) throw new NotFoundException();
    this.productos.splice(index, 1);
  }
}