import { IsNumberString, IsOptional } from "class-validator";

export class GetProductDto {

    @IsOptional()
    @IsNumberString({}, { message: "Categoría debe ser un número" })
    categoryId?: number;

    @IsOptional()
    @IsNumberString({}, { message: "Página debe ser un número" })
    take?: number;

    @IsOptional()
    @IsNumberString({}, { message: "Saltar debe ser un número" })
    skip: number;
}