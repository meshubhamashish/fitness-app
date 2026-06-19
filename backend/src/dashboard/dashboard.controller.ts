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

  // GET /dashboard/report?userId=&range=&date=YYYY-MM-DD
  @Get('report')
  report(
    @Query('userId') userId?: string,
    @Query('range') range?: string,
    @Query('date') date?: string,
  ) {
    return this.dashboardService.report(userId, range, date);
  }
}
