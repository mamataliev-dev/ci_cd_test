import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { UsersService } from './users.service';
import { User } from './user.schema';

const mockUser = { _id: 'some-id', name: 'Alice', email: 'alice@example.com' };

const mockUserModel = {
  find: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue([mockUser]) }),
  create: jest.fn().mockResolvedValue(mockUser),
};

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getModelToken(User.name), useValue: mockUserModel },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should return all users', async () => {
    const users = await service.findAll();
    expect(users).toEqual([mockUser]);
    expect(mockUserModel.find).toHaveBeenCalled();
  });

  it('should create a user', async () => {
    const user = await service.create({ name: 'Alice', email: 'alice@example.com' });
    expect(user).toEqual(mockUser);
    expect(mockUserModel.create).toHaveBeenCalledWith({ name: 'Alice', email: 'alice@example.com' });
  });
});
