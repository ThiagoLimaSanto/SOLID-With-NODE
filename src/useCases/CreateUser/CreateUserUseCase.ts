import { User } from "../../entities/User.js";
import { IMailProvider } from "../../providers/IMailProvider.js";
import { IUsersRepository } from "../../repositories/IUsersRepository.js";
import { ICreateUserRequestDTO } from "./CreateUserDTO.js";

export class CreateUserUseCase {
  constructor(
    private usersReository: IUsersRepository,
    private mailProvider: IMailProvider,
  ) {}
  async execute(data: ICreateUserRequestDTO) {
    const userAlreadyExists = await this.usersReository.findByEmail(data.email);

    console.log(userAlreadyExists);

    if (userAlreadyExists) {
      throw new Error("User already exists");
    }

    const user = new User(data);

    await this.usersReository.save(user);

    await this.mailProvider.sendMail({
      to: { email: data.email, name: data.name },
      from: {
        email: "noreply@example.com",
        name: "Example App",
      },
      subject: "Welcome to our app",
      body: "<h1>Welcome to our app</h1>",
    });
  }
}
