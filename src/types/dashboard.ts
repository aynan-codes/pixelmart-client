export interface DashboardStat {
  title: string;
  value: string;
  change?: string;
  description?: string;
}

export interface DashboardActivity {
  id: number | string;
  title: string;
  description: string;
  date: string;
  status?: string;
}

export interface DashboardChartData {
  label: string;
  value: number;
}