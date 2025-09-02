import { Module } from "@nestjs/common";
import { ConfigurationModule } from "../configuration/configuration.module";
import { DatabaseService } from "./services/database/database.service";

@Module({
  imports: [ConfigurationModule],
	providers: [DatabaseService],
})
export class DatabaseModule {}
