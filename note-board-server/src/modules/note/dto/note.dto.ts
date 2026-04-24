import { ApiProperty } from "@nestjs/swagger";
import { COLORS } from "../schemas";
import { IsDateString, IsEnum, IsNumber, IsOptional, IsString, Max, Min } from "class-validator";

export class NoteDto {

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    id?: number;

    @ApiProperty()
    @IsString()
    title: string;

    @ApiProperty()
    // @IsOptional()
    @IsString()
    content: string;

    @ApiProperty({ enum: COLORS})
    // @IsOptional()
    @IsEnum(COLORS)
    color: typeof COLORS[number];

    @ApiProperty()
    @IsString()
    @IsOptional()
    creatorId?: number;

    @ApiProperty()
    @IsNumber()
    @Min(0)
    @Max(10000)
    position: number;


    @ApiProperty({ required: false })
    @IsOptional()
    @IsDateString()
    createdAt?: string;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsDateString()
    updatedAt?: string;
}
