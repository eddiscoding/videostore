import {
	Body,
	Controller,
	Get,
	Post,
	UnauthorizedException,
	UseGuards,
} from "@nestjs/common";
import { ApiBearerAuth, ApiResponse } from "@nestjs/swagger";
import { ZodResponse } from "nestjs-zod";
import {
	LoginRequestDTO,
	LoginResponseDTO,
	type LoginResponseType,
} from "@/schemas/auth/login.schema";
import {
	BasicResponseDTO,
	BasicResponseType,
} from "@/schemas/common/common.schema";
import { JwtGuard } from "../../guards/jwt/jwt.guard";
import { AuthService } from "../../services/auth/auth.service";

@Controller("/api/v1/auth")
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@ApiResponse({ status: 200, type: LoginResponseDTO })
	@ApiResponse({ status: 401, type: LoginResponseDTO })
	@ZodResponse({ type: LoginResponseDTO })
	@Post("/sign-in")
	async signIn(@Body() payload: LoginRequestDTO) {
		const { email, password } = payload;
		const { token } = await this.authService.verifyCredentials(email, password);

		if (token) {
			const response: LoginResponseType = {
				statusCode: 200,
				data: {
					token: token,
				},
			};

			return response;
		}

		const response: LoginResponseType = {
			statusCode: 401,
			message:
				"Wrong email or password. If you believe this to be an error, either recover your password or contact an administrator.",
			errors: [
				{
					code: "WRONG_CREDENTIALS",
				},
			],
		};

		throw new UnauthorizedException(response);
	}

	@UseGuards(JwtGuard)
	@ZodResponse({ type: BasicResponseDTO })
	@ApiResponse({ status: 200, type: BasicResponseDTO })
	@ApiResponse({ status: 401, type: BasicResponseDTO })
	@ApiBearerAuth()
	@Get("/status")
	async status() {
		const res: BasicResponseType = {
			statusCode: 200,
			message: "Status OK!",
		};

		return res;
	}

	@UseGuards(JwtGuard)
	@ZodResponse({ type: BasicResponseDTO })
	@ApiResponse({ status: 200, type: BasicResponseDTO })
	@ApiResponse({ status: 401, type: BasicResponseDTO })
	@ApiBearerAuth()
	@Get("/sign-up")
	async signUp() {
		const res: BasicResponseType = {
			statusCode: 200,
			message: "Status OK!",
		};

		return res;
	}
}
