import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  // GET /dashboard/summary?userId=&date=YYYY-MM-DD
  @Get('summary')
  summary(@Query('userId') userId?: string, @Query('date') date?: string) {
    return this.dashboardService.summary(userId, date);
  }
}
