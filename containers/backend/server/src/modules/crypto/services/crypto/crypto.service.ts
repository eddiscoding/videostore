import { Injectable } from "@nestjs/common";
import argon2 from "argon2";

@Injectable()
export class CryptoService {
	public async hashText(text: string) {
		return await argon2.hash(text);
	}

	public async compareText(original: string, hashed: string) {
		return (await this.hashText(original)) === hashed;
	}
}
