import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { VehicleService } from './vehicle/vehicle.service';
import { PositionService } from './position/position.service';
import { PrismaService } from './prisma/prisma.service';

// ─── Mock PrismaService ───────────────────────────────────────────────────────

const mockPrismaService = {
  vehicle: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    delete: jest.fn(),
  },
  position: {
    create: jest.fn(),
    findMany: jest.fn(),
    findFirst: jest.fn(),
  },
};

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockVehicle = {
  id: 'bc5ccc01-e0ef-43bd-84b3-2935027e6540',
  plateNumber: 'TN-123-456',
  type: 'CAR',
  ownerId: '48f742a4-37e3-4f11-a2db-f32c37258188',
  createdAt: new Date('2026-05-18T12:53:13.291Z'),
};

const mockPosition = {
  id: '64eae7c9-5c80-4004-9444-e65c87b26fc8',
  vehicleId: 'bc5ccc01-e0ef-43bd-84b3-2935027e6540',
  latitude: 36.8189,
  longitude: 10.1658,
  timestamp: new Date('2026-05-18T12:57:15.905Z'),
};

// ═══════════════════════════════════════════════════════════════════════════════
// VehicleService Tests
// ═══════════════════════════════════════════════════════════════════════════════

describe('VehicleService', () => {
  let vehicleService: VehicleService;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VehicleService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    vehicleService = module.get<VehicleService>(VehicleService);
    prisma = mockPrismaService;

    jest.clearAllMocks();
  });

  // ── create ──────────────────────────────────────────────────────────────────

  describe('create()', () => {
    it('devrait créer un véhicule avec les données correctes', async () => {
      prisma.vehicle.create.mockResolvedValue(mockVehicle);

      const input = { plateNumber: 'TN-123-456', type: 'CAR' as any };
      const result = await vehicleService.create(input, mockVehicle.ownerId);

      expect(prisma.vehicle.create).toHaveBeenCalledWith({
        data: { ...input, ownerId: mockVehicle.ownerId },
      });
      expect(result).toEqual(mockVehicle);
    });

    it('devrait inclure le ownerId dans la création', async () => {
      prisma.vehicle.create.mockResolvedValue(mockVehicle);

      await vehicleService.create(
        { plateNumber: 'TN-789-012', type: 'BUS' as any },
        'owner-456',
      );

      expect(prisma.vehicle.create).toHaveBeenCalledWith({
        data: { plateNumber: 'TN-789-012', type: 'BUS', ownerId: 'owner-456' },
      });
    });
  });

  // ── findAll ─────────────────────────────────────────────────────────────────

  describe('findAll()', () => {
    it('devrait retourner tous les véhicules triés par date décroissante', async () => {
      const vehicles = [mockVehicle, { ...mockVehicle, id: 'other-id', plateNumber: 'TN-789-012' }];
      prisma.vehicle.findMany.mockResolvedValue(vehicles);

      const result = await vehicleService.findAll();

      expect(prisma.vehicle.findMany).toHaveBeenCalledWith({
        orderBy: { createdAt: 'desc' },
      });
      expect(result).toHaveLength(2);
    });

    it('devrait retourner un tableau vide si aucun véhicule', async () => {
      prisma.vehicle.findMany.mockResolvedValue([]);

      const result = await vehicleService.findAll();

      expect(result).toEqual([]);
    });
  });

  // ── findByOwner ─────────────────────────────────────────────────────────────

  describe('findByOwner()', () => {
    it('devrait retourner les véhicules du propriétaire', async () => {
      prisma.vehicle.findMany.mockResolvedValue([mockVehicle]);

      const result = await vehicleService.findByOwner(mockVehicle.ownerId);

      expect(prisma.vehicle.findMany).toHaveBeenCalledWith({
        where: { ownerId: mockVehicle.ownerId },
      });
      expect(result).toEqual([mockVehicle]);
    });

    it('devrait retourner tableau vide si le propriétaire n\'a pas de véhicules', async () => {
      prisma.vehicle.findMany.mockResolvedValue([]);

      const result = await vehicleService.findByOwner('unknown-owner');

      expect(result).toEqual([]);
    });
  });

  // ── findById ────────────────────────────────────────────────────────────────

  describe('findById()', () => {
    it('devrait retourner un véhicule par son id', async () => {
      prisma.vehicle.findUnique.mockResolvedValue(mockVehicle);

      const result = await vehicleService.findById(mockVehicle.id);

      expect(prisma.vehicle.findUnique).toHaveBeenCalledWith({
        where: { id: mockVehicle.id },
      });
      expect(result).toEqual(mockVehicle);
    });

    it('devrait lever NotFoundException si le véhicule n\'existe pas', async () => {
      prisma.vehicle.findUnique.mockResolvedValue(null);

      await expect(vehicleService.findById('id-inexistant')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('devrait lever NotFoundException avec le bon message', async () => {
      prisma.vehicle.findUnique.mockResolvedValue(null);

      await expect(vehicleService.findById('xyz')).rejects.toThrow(
        'Vehicle xyz not found',
      );
    });
  });

  // ── delete ──────────────────────────────────────────────────────────────────

  describe('delete()', () => {
    it('devrait supprimer un véhicule existant', async () => {
      prisma.vehicle.findUnique.mockResolvedValue(mockVehicle);
      prisma.vehicle.delete.mockResolvedValue(mockVehicle);

      const result = await vehicleService.delete(mockVehicle.id);

      expect(prisma.vehicle.delete).toHaveBeenCalledWith({
        where: { id: mockVehicle.id },
      });
      expect(result).toEqual(mockVehicle);
    });

    it('devrait lever NotFoundException si le véhicule n\'existe pas', async () => {
      prisma.vehicle.findUnique.mockResolvedValue(null);

      await expect(vehicleService.delete('id-inexistant')).rejects.toThrow(
        NotFoundException,
      );
      expect(prisma.vehicle.delete).not.toHaveBeenCalled();
    });
  });

  // ── getPositions ────────────────────────────────────────────────────────────

  describe('getPositions()', () => {
    it('devrait retourner les positions avec la limite par défaut (50)', async () => {
      prisma.position.findMany.mockResolvedValue([mockPosition]);

      const result = await vehicleService.getPositions(mockVehicle.id);

      expect(prisma.position.findMany).toHaveBeenCalledWith({
        where: { vehicleId: mockVehicle.id },
        orderBy: { timestamp: 'desc' },
        take: 50,
      });
      expect(result).toEqual([mockPosition]);
    });

    it('devrait respecter la limite personnalisée', async () => {
      prisma.position.findMany.mockResolvedValue([mockPosition]);

      await vehicleService.getPositions(mockVehicle.id, 10);

      expect(prisma.position.findMany).toHaveBeenCalledWith({
        where: { vehicleId: mockVehicle.id },
        orderBy: { timestamp: 'desc' },
        take: 10,
      });
    });
  });
});

// ═══════════════════════════════════════════════════════════════════════════════
// PositionService Tests
// ═══════════════════════════════════════════════════════════════════════════════

describe('PositionService', () => {
  let positionService: PositionService;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PositionService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    positionService = module.get<PositionService>(PositionService);
    prisma = mockPrismaService;

    jest.clearAllMocks();
  });

  // ── record ──────────────────────────────────────────────────────────────────

  describe('record()', () => {
    it('devrait enregistrer une nouvelle position GPS', async () => {
      prisma.position.create.mockResolvedValue(mockPosition);

      const input = {
        vehicleId: mockVehicle.id,
        latitude: 36.8189,
        longitude: 10.1658,
      };

      const result = await positionService.record(input as any);

      expect(prisma.position.create).toHaveBeenCalledWith({ data: input });
      expect(result).toEqual(mockPosition);
    });

    it('devrait enregistrer des coordonnées GPS valides', async () => {
      const positionAriana = { ...mockPosition, latitude: 36.8625, longitude: 10.1956 };
      prisma.position.create.mockResolvedValue(positionAriana);

      const input = { vehicleId: mockVehicle.id, latitude: 36.8625, longitude: 10.1956 };
      const result = await positionService.record(input as any);

      expect(result.latitude).toBe(36.8625);
      expect(result.longitude).toBe(10.1956);
    });
  });

  // ── getHistory ──────────────────────────────────────────────────────────────

  describe('getHistory()', () => {
    it('devrait retourner l\'historique des positions triées par date décroissante', async () => {
      const positions = [
        { ...mockPosition, timestamp: new Date('2026-05-18T13:00:00Z') },
        { ...mockPosition, timestamp: new Date('2026-05-18T12:57:15Z') },
        { ...mockPosition, timestamp: new Date('2026-05-18T12:50:00Z') },
      ];
      prisma.position.findMany.mockResolvedValue(positions);

      const result = await positionService.getHistory(mockVehicle.id, 50);

      expect(prisma.position.findMany).toHaveBeenCalledWith({
        where: { vehicleId: mockVehicle.id },
        orderBy: { timestamp: 'desc' },
        take: 50,
      });
      expect(result).toHaveLength(3);
    });

    it('devrait utiliser la limite par défaut de 50', async () => {
      prisma.position.findMany.mockResolvedValue([mockPosition]);

      await positionService.getHistory(mockVehicle.id);

      expect(prisma.position.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ take: 50 }),
      );
    });

    it('devrait retourner tableau vide si aucune position', async () => {
      prisma.position.findMany.mockResolvedValue([]);

      const result = await positionService.getHistory('id-sans-positions', 10);

      expect(result).toEqual([]);
    });
  });

  // ── getLatest ───────────────────────────────────────────────────────────────

  describe('getLatest()', () => {
    it('devrait retourner la dernière position du véhicule', async () => {
      prisma.position.findFirst.mockResolvedValue(mockPosition);

      const result = await positionService.getLatest(mockVehicle.id);

      expect(prisma.position.findFirst).toHaveBeenCalledWith({
        where: { vehicleId: mockVehicle.id },
        orderBy: { timestamp: 'desc' },
      });
      expect(result).toEqual(mockPosition);
    });

    it('devrait retourner null si le véhicule n\'a pas de positions', async () => {
      prisma.position.findFirst.mockResolvedValue(null);

      const result = await positionService.getLatest('id-sans-positions');

      expect(result).toBeNull();
    });
  });
});