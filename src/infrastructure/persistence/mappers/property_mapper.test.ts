import { Property } from '../../../domain/entities/property';
import { PropertyEntity } from '../entities/property_entity';
import { PropertyMapper } from './property_mapper';

describe('PropertyMapper', () => {
  it('deve converter PropertyEntity em Property corretamente', () => {
    const entity = new PropertyEntity();
    entity.id = '1';
    entity.name = 'Casa na Praia';
    entity.description = 'Vista para o mar';
    entity.maxGuests = 6;
    entity.basePricePerNight = 200;

    const property = PropertyMapper.toDomain(entity);

    expect(property.getId()).toBe(entity.id);
    expect(property.getName()).toBe(entity.name);
    expect(property.getDescription()).toBe(entity.description);
    expect(property.getMaxGuests()).toBe(entity.maxGuests);
    expect(property.getBasePricePerNight()).toBe(
      Number(entity.basePricePerNight),
    );
  });
  it('deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity', () => {
    const entity = new PropertyEntity();
    entity.id = '1';
    entity.description = 'Vista para o mar';
    entity.maxGuests = 6;
    entity.basePricePerNight = 200;

    expect(() => {
      PropertyMapper.toDomain(entity);
    }).toThrow('O nome é obrigatório');
  });
  it('deve converter Property para PropertyEntity corretamente', () => {
    const property = new Property(
      '1',
      'Casa na Praia',
      'Vista para o mar',
      6,
      200,
    );

    const entity = PropertyMapper.toPersistence(property);

    expect(entity.id).toBe(property.getId());
    expect(entity.name).toBe(property.getName());
    expect(entity.description).toBe(property.getDescription());
    expect(entity.maxGuests).toBe(property.getMaxGuests());
    expect(entity.basePricePerNight).toBe(property.getBasePricePerNight());
  });
});
