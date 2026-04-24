import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsEmail, IsString, Length } from "class-validator";

export class SignupDTO {

    @ApiProperty({ required: true })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({ required: true })
    @Length(6, 100)
    password: string;

    @ApiProperty({ required: true })
    @IsString()
    @Length(2, 100)
    fullname: string;
}