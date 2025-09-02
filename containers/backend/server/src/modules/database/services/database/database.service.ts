import { Injectable } from "@nestjs/common";
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { ConfigurationService } from "@/modules/configuration/services/configuration/configuration.service";

@Injectable()
export class DatabaseService {
	private dbClient: NodePgDatabase;

	constructor(configurationService: ConfigurationService) {
		// Ensure that this class is only being instantiated once
		console.info("DATABASE SERVICE BEING CREATED...");

		// Create a pool (one per app, not per request!)
		const databasePool = new Pool({
			connectionString: configurationService.getEnvConfiguration().DB_URL,
			max: Number(configurationService.getEnvConfiguration().DB_POOL_SIZE),
		});

		this.dbClient = drizzle(databasePool, {
			casing: "snake_case",
		});
	}

	public getDBClient() {
		return this.dbClient;
	}
}
