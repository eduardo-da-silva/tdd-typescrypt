import { Booking } from '../../../domain/entities/booking';
import { Property } from '../../../domain/entities/property';
import { User } from '../../../domain/entities/user';
import { DateRange } from '../../../domain/value_objects/date_range';
import { BookingEntity } from '../entities/booking_entity';
import { PropertyEntity } from '../entities/property_entity';
import { UserEntity } from '../entities/user_entity';
import { BookingMapper } from './booking_mapper';

describe('BookingMapper', () => {
  it('deve converter BookingEntity em Booking corretamente', () => {
    const entity = new BookingEntity();
    entity.id = '1';
    entity.startDate = new Date('2023-10-01');
    entity.endDate = new Date('2023-10-05');
    entity.guestCount = 2;
    entity.totalPrice = 1000;
    entity.status = 'CONFIRMED';

    const propertyEntity = new PropertyEntity();
    propertyEntity.id = '1';
    propertyEntity.name = 'Casa na Praia';
    propertyEntity.description = 'Vista para o mar';
    propertyEntity.maxGuests = 6;
    propertyEntity.basePricePerNight = 200;

    const guestEntity = new UserEntity();
    guestEntity.id = '1';
    guestEntity.name = 'Carlos';

    entity.property = propertyEntity;
    entity.guest = guestEntity;

    const booking = BookingMapper.toDomain(entity);

    expect(booking.getId()).toBe(entity.id);
    expect(booking.getDateRange().getStartDate()).toEqual(entity.startDate);
    expect(booking.getDateRange().getEndDate()).toEqual(entity.endDate);
    expect(booking.getGuestCount()).toBe(entity.guestCount);
    expect(booking.getTotalPrice()).toBe(Number(entity.totalPrice));
    expect(booking.getStatus()).toBe(entity.status);
  });
  it('deve lançar erro de validação ao faltar campos obrigatórios no BookingEntity', () => {
    const propertyEntity = new PropertyEntity();
    propertyEntity.id = '1';
    propertyEntity.name = 'Casa na Praia';
    propertyEntity.description = 'Vista para o mar';
    propertyEntity.maxGuests = 6;
    propertyEntity.basePricePerNight = 200;

    const guestEntity = new UserEntity();
    guestEntity.id = '1';
    guestEntity.name = 'Carlos';

    const entity = new BookingEntity();
    entity.id = '1';
    entity.startDate = new Date('2023-10-01');
    entity.endDate = new Date('2023-10-05');
    entity.guestCount = 2;
    entity.totalPrice = 1000;
    // entity.property = propertyEntity;
    entity.guest = guestEntity;

    expect(() => {
      BookingMapper.toDomain(entity);
    }).toThrow('Property is required to create a Booking');
  });
  it('deve converter Booking para BookingEntity corretamente', () => {
    const property = new Property(
      '1',
      'Casa na Praia',
      'Vista para o mar',
      6,
      200,
    );
    const guest = new User('1', 'Carlos');
    const dateRange = new DateRange(
      new Date('2023-10-01'),
      new Date('2023-10-05'),
    );
    const booking = new Booking('1', property, guest, dateRange, 2);

    const entity = BookingMapper.toPersistence(booking);

    expect(entity.id).toBe(booking.getId());
    expect(entity.startDate).toEqual(booking.getDateRange().getStartDate());
    expect(entity.endDate).toEqual(booking.getDateRange().getEndDate());
    expect(entity.guestCount).toBe(booking.getGuestCount());
    expect(entity.totalPrice).toBe(booking.getTotalPrice());
    expect(entity.status).toBe(booking.getStatus());
  });
});
