import { ApiProperty } from "@nestjs/swagger"
import { Exclude, Expose } from "class-transformer"
import { IsBoolean, IsEmail, IsNumber, IsObject, IsOptional, IsString } from "class-validator"
import { ProfileDto } from "src/profile/profile.dto"

export class AuthDto {
	@IsNumber()
	@IsOptional()
	id?: number

	@IsString()
	@IsEmail()
	@ApiProperty()
	email: string

	@IsString()
	@Exclude()
	@ApiProperty()
	password: string
}

export class AuthResultDto {
	@IsNumber()
	@ApiProperty()
	id: number

	@IsEmail()
	@ApiProperty()
	email: string

	@IsString()
	@ApiProperty()
	access_token: string

	@IsString()
	@ApiProperty()
	refresh_token: string
}

export class AuthRegResDto {
	@IsNumber()
	@ApiProperty()
	id: number

	@IsEmail()
	@ApiProperty()
	email: string
}

export class AuthMeDto {
	@IsNumber()
	@ApiProperty()
	id: number

	@IsEmail()
	@ApiProperty()
	email: string

	@IsBoolean()
	@ApiProperty()
	verified: boolean

	@IsBoolean()
	@ApiProperty()
	is_logged_in: boolean
}

export class AuthMeWithProfileDto {
	@IsNumber()
	@ApiProperty()
	id: number

	@IsEmail()
	@ApiProperty()
	email: string

	@IsBoolean()
	@ApiProperty()
	verified: boolean

	@IsBoolean()
	@ApiProperty()
	is_logged_in: boolean

	@IsObject()
	@ApiProperty()
	profile: ProfileDto
}
