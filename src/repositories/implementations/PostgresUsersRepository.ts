import { User } from "../../entities/User.js";
import { IUsersRepository } from "../IUsersRepository.js";

export class PostgresUsersRepository implements IUsersRepository {
  private users: User[] = [];

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) || null;
  }
  async save(user: User): Promise<void> {
    this.users.push(user);
  }
}
