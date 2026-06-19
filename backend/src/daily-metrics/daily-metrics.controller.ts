import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { DailyMetricsService } from './daily-metrics.service';
import { UpdateDailyMetricsDto } from './dto/daily-metrics.dto';

@Controller('daily-metrics')
export class DailyMetricsController {
  constructor(private readonly dailyMetricsService: DailyMetricsService) {}

  @Get()
  find(@Query('userId') userId?: string, @Query('date') date?: string) {
    const todayStr = new Date().toISOString().split('T')[0];
    return this.dailyMetricsService.find(userId || 'user-1', date || todayStr);
  }

  @Post()
  update(@Body() dto: UpdateDailyMetricsDto) {
    return this.dailyMetricsService.update(dto);
  }
}
