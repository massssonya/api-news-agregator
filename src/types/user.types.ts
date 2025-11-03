import { UserDto } from "./dto/user.dto";

export type User = Omit<UserDto, 'password'>