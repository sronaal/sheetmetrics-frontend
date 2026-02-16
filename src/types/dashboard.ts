export interface Dashboard {
    id: string;
    name: string;
    config: any;
    projectId: string;
    createdAt: string;
    updatedAt: string;
}

export interface KPI {
    label: string;
    value: string | number;
    trend?: 'up' | 'down';
    change?: string;
}

export interface ChartData {
    [key: string]: any;
}

export interface ChartConfig {
    type: 'bar' | 'line' | 'pie' | 'area';
    title: string;
    data: ChartData[];
    xKey?: string;
    yKey?: string;
}
