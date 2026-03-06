import { Injectable } from '@nestjs/common';
import { Categoria } from './model/categoria';
import { CategoriaDto } from './dto/categoria-dto';
import { NotFoundException } from '@nestjs/common';


@Injectable()
export class CategoriasService {


    private categorias:Categoria[]=[];
    //CRUD
    //R- Leer una categoria
    //U- Actualizar una categoria
    //D- Eliminar una categoria

//R- Leer todas las categorias
    getAll():Categoria[]{
        return this.categorias;
    }

    //C- Crear una categoria
   createCategoria(categoriaDto: CategoriaDto): Categoria {
    const nuevaCategoria: Categoria = {
      id: this.categorias.length + 1, // Generación simple de ID
      ...categoriaDto,
    };
    this.categorias.push(nuevaCategoria);
    return nuevaCategoria;
  }


// U- Actualizar una categoría
  updateCategoria(id: number, categoriaDto: CategoriaDto): Categoria {
    const index = this.categorias.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`No se puede actualizar: ID ${id} no existe`);
    }
    
    // Mantenemos el ID original y actualizamos el resto
    this.categorias[index] = { id, ...categoriaDto };
    return this.categorias[index];
  }

  // D- Eliminar una categoría
  deleteCategoria(id: number): void {
    const index = this.categorias.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`No se puede eliminar: ID ${id} no existe`);
    }
    this.categorias.splice(index, 1);
  }
}

