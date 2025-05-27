import { CreatePropertyDTO } from '../../application/dtos/create_propery_dto';
import { Request, Response } from 'express';
import { PropertyService } from '../../application/services/property_service';

export class PropertyController {
  private propertyService: PropertyService;

  constructor(propertyService: PropertyService) {
    this.propertyService = propertyService;
  }

  async createProperty(req: Request, res: Response): Promise<Response> {
    const { name, description, maxGuests, basePricePerNight } = req.body;

    if (!name) {
      return res.status(400).json({
        message: 'O nome da propriedade é obrigatório.',
      });
    }

    if (maxGuests <= 0) {
      return res.status(400).json({
        message: 'A capacidade máxima deve ser maior que zero.',
      });
    }

    if (!basePricePerNight) {
      return res.status(400).json({
        message: 'O preço base por noite é obrigatório.',
      });
    }

    const dto: CreatePropertyDTO = {
      name: name,
      description: description,
      maxGuests: maxGuests,
      basePricePerNight: basePricePerNight,
    };

    const property = await this.propertyService.createProperty(dto);
    return res.status(201).json({
      message: 'Property created successfully',
      property: {
        id: property.getId(),
        name: property.getName(),
        description: property.getDescription(),
        maxGuests: property.getMaxGuests(),
        basePricePerNight: property.getBasePricePerNight(),
      },
    });
  }
}
