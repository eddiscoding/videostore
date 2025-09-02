import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { CryptoService } from "@/modules/crypto/services/crypto/crypto.service";

@Injectable()
export class AuthService {
	constructor(
		private readonly cryptoService: CryptoService,
		private readonly jwtService: JwtService,
	) {}

	async verifyCredentials(email: string, password: string) {
		const hashedPassword = await this.cryptoService.hashText("string");
		const user = { id: "1", email, password: hashedPassword };

		if (user) {
			// User exists. Compare passwords
			const match = password === "string";

			if (match) {
				// Password matches
				const token = await this.jwtService.signAsync({
					sub: user.id,
				});

				return {
					token,
				};
			}

			return {
				token: null,
			};
		}

		return {
			token: null,
		};
	}
}
