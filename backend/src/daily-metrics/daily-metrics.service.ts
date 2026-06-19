import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { JsonStorageService } from '../storage/json-storage.service';
import { UpdateDailyMetricsDto } from './dto/daily-metrics.dto';
import { DEFAULT_USER_ID } from '../common/date.util';

const COLLECTION = 'daily-metrics';

export interface DailyMetrics {
  id: string;
  userId: string;
  date: string;
  waterIntake: number;
  sleepHours: number;
  weight?: number;
}

@Injectable()
export class DailyMetricsService {
  constructor(private readonly storage: JsonStorageService) {}

  find(userId: string, date: string): DailyMetrics | undefined {
    const records = this.storage.getAll<DailyMetrics>(COLLECTION);
    return records.find((r) => r.userId === userId && r.date === date);
  }

  findAllForUser(userId: string): DailyMetrics[] {
    const records = this.storage.getAll<DailyMetrics>(COLLECTION);
    return records.filter((r) => r.userId === userId);
  }

  update(dto: UpdateDailyMetricsDto): DailyMetrics {
    const userId = dto.userId || DEFAULT_USER_ID;
    const records = this.storage.getAll<DailyMetrics>(COLLECTION);
    const record = records.find((r) => r.userId === userId && r.date === dto.date);

    if (record) {
      const updatedPatch: Partial<DailyMetrics> = {};
      if (dto.waterIntake !== undefined) updatedPatch.waterIntake = dto.waterIntake;
      if (dto.sleepHours !== undefined) updatedPatch.sleepHours = dto.sleepHours;
      if (dto.weight !== undefined) updatedPatch.weight = dto.weight;

      const updated = this.storage.update<DailyMetrics>(COLLECTION, record.id, updatedPatch);
      return updated!;
    } else {
      const newRecord: DailyMetrics = {
        id: uuid(),
        userId,
        date: dto.date,
        waterIntake: dto.waterIntake ?? 0,
        sleepHours: dto.sleepHours ?? 0,
        weight: dto.weight,
      };
      return this.storage.create<DailyMetrics>(COLLECTION, newRecord);
    }
  }

  getWeightTrend(userId: string, startDate?: string, endDate?: string): {
    trend: 'gaining' | 'losing' | 'stable' | 'insufficient_data';
    startWeight: number;
    endWeight: number;
    change: number;
    message: string;
  } {
    const user = this.storage.getById<{ id: string; weight?: number }>('users', userId);
    const profileWeight = user?.weight ?? 70;

    const allMetrics = this.storage
      .getAll<DailyMetrics>(COLLECTION)
      .filter((r) => r.userId === userId && r.weight !== undefined && r.weight > 0)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (allMetrics.length === 0) {
      return {
        trend: 'insufficient_data',
        startWeight: profileWeight,
        endWeight: profileWeight,
        change: 0,
        message: 'No weight logs available. Please record your weight daily.',
      };
    }

    // Filter within range if specified
    const rangeMetrics = allMetrics.filter((m) => {
      const matchStart = !startDate || m.date >= startDate;
      const matchEnd = !endDate || m.date <= endDate;
      return matchStart && matchEnd;
    });

    let startW = profileWeight;
    let endW = profileWeight;

    if (rangeMetrics.length >= 2) {
      startW = rangeMetrics[0].weight!;
      endW = rangeMetrics[rangeMetrics.length - 1].weight!;
    } else if (allMetrics.length >= 2) {
      // Fallback to overall history if range doesn't have enough data
      startW = allMetrics[0].weight!;
      endW = allMetrics[allMetrics.length - 1].weight!;
    } else {
      // Only 1 weight record in history
      const singleMetric = allMetrics[0];
      startW = profileWeight;
      endW = singleMetric.weight!;
    }

    const change = Math.round((endW - startW) * 10) / 10;
    let trend: 'gaining' | 'losing' | 'stable' | 'insufficient_data' = 'stable';
    let message = 'Stable weight';

    if (allMetrics.length < 2 && startW === endW) {
      return {
        trend: 'insufficient_data',
        startWeight: startW,
        endWeight: endW,
        change: 0,
        message: 'Log your weight on multiple days to calculate trends.',
      };
    }

    if (change > 0.1) {
      trend = 'gaining';
      message = `Gaining weight (+${change} kg)`;
    } else if (change < -0.1) {
      trend = 'losing';
      message = `Losing weight (${change} kg)`;
    } else {
      trend = 'stable';
      message = 'Stable weight (no significant change)';
    }

    return { trend, startWeight: startW, endWeight: endW, change, message };
  }
}
