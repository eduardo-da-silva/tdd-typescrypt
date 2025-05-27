import { CreateUserDTO } from './../../application/dtos/create_user_dto';
import { Request, Response } from 'express';
import { UserService } from '../../application/services/user_service';

export class UserController {
  private userService: UserService;

  constructor(userService: UserService) {
    this.userService = userService;
  }

  async createUser(req: Request, res: Response): Promise<Response> {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        message: 'O campo nome é obrigatório.',
      });
    }

    const dto: CreateUserDTO = {
      name: name,
    };

    const user = await this.userService.createUser(dto);
    return res.status(201).json({
      message: 'User created successfully',
      user: {
        id: user.getId(),
        name: user.getName(),
      },
    });
  }
}
