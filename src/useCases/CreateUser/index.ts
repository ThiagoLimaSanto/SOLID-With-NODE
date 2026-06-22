import { MailTrapMailProvider } from "../../implementations/MailTrapMailProvider.js";
import { PostgresUsersRepository } from "../../repositories/implementations/PostgresUsersRepository.js";
import { CreateUserController } from "./CreateUserController.js";
import { CreateUserUseCase } from "./CreateUserUseCase.js";

const mailTrapMailProvider = new MailTrapMailProvider();
const postgresUsersRepository = new PostgresUsersRepository();

export const createUserUseCase = new CreateUserUseCase(
  postgresUsersRepository,
  mailTrapMailProvider,
);

export const createUserController = new CreateUserController(createUserUseCase);