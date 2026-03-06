import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { ProductosService } from './productos.service';
//import { CreateProductoDto } from './dto/create-producto.dto';
//import { UpdateProductoDto } from './dto/update-producto.dto';
import { ProductoDto } from './dto/productoDto';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosservice: ProductosService) {}

  @Get()
findAll() { return this.productosservice.getAll(); }

@Post()
create(@Body() dto: ProductoDto) { return this.productosservice.createProducto(dto); }

@Put(':id')
update(@Param('id') id: string, @Body() dto: ProductoDto) { 
  return this.productosservice.updateProducto(+id, dto); 
}
@Delete(':id')
remove(@Param('id') id: string) { 
  return this.productosservice.deleteProducto(+id); 
}
}
