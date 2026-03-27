import { IsInt, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateProductDto {

    @IsNotEmpty({ message: "El nombre del producto no puede estar vacío" })
    @IsString({ message: "Nombre no válido" })
    name: string;


    @IsNotEmpty({ message: "El precio del producto no puede estar vacío" })
    @IsNumber({ maxDecimalPlaces: 2 }, { message: "precio no válido" })
    price: number;

    @IsNotEmpty({ message: "La cantidad de inventario no puede estar vacío" })
    @IsNumber({ maxDecimalPlaces: 0 }, { message: "Cantidad de inventario no válida" })
    inventory: number;

    @IsNotEmpty({ message: "La categoría del producto no puede estar vacío" })
    @IsInt({ message: "Categoría no válida" })
    categoryId: number;
}
