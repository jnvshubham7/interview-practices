import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
export declare class UsersService {
    private users;
    create(createUserDto: CreateUserDto): User;
    findAll(): User[];
    findOne(id: string): User;
    findByEmail(email: string): User | null;
    update(id: string, updateUserDto: UpdateUserDto): User;
    remove(id: string): User;
    findByAgeRange(minAge: number, maxAge: number): User[];
    searchByName(searchTerm: string): User[];
}
