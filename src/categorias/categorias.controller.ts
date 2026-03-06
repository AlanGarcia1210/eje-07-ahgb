import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { CategoriaDto } from './dto/categoria-dto';

@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasservice: CategoriasService) {}

  @Get()
findAll() { return this.categoriasservice.getAll(); }

@Post()
create(@Body() dto: CategoriaDto) { return this.categoriasservice.createCategoria(dto); }

@Put(':id')
update(@Param('id') id: string, @Body() dto: CategoriaDto) { 
  return this.categoriasservice.updateCategoria(+id, dto); 
}
@Delete(':id')
remove(@Param('id') id: string) { 
  return this.categoriasservice.deleteCategoria(+id); 
}
}


