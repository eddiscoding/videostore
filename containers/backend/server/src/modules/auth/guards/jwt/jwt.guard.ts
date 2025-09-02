import {
	CanActivate,
	ExecutionContext,
	Injectable,
	UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import type {
	BasicResponseType,
	JWTPayloadType,
	RequestWithUser,
} from "@/schemas/common/common.schema";

@Injectable()
export class JwtGuard implements CanActivate {
	constructor(private jwtService: JwtService) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const request: RequestWithUser = context.switchToHttp().getRequest();
		const token = this.extractTokenFromHeader(request);

		if (!token) {
			const response: BasicResponseType = {
				statusCode: 401,
				message: "No JWT token provided",
				errors: [
					{
						code: "NO_AUTHORIZATION_HEADER",
					},
				],
			};

			throw new UnauthorizedException(response);
		}

		try {
			const { sub }: JWTPayloadType = await this.jwtService.verifyAsync(token);

			// 💡 We're assigning the payload to the request object here
			// so that we can access it in our route handlers
			request.user = sub;
		} catch (_error) {
			const response: BasicResponseType = {
				statusCode: 401,
				message: "Couldn't verify JWT",
				errors: [
					{
						code: "INCORRECT_JWT_PROVIDED",
					},
				],
			};

			throw new UnauthorizedException(response);
		}

		return true;
	}

	private extractTokenFromHeader(request: RequestWithUser) {
		const [type, token] = request.headers.authorization?.split(" ") ?? [];
		return type === "Bearer" ? token : undefined;
	}
}
