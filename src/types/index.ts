export interface ChartData {
    labels: string[];
    datasets: {
        label: string;
        data: number[];
        backgroundColor: string[];
        borderColor: string[];
        borderWidth: number;
    }[];
}

export interface Statistics {
    totalFailures: number;
    averageDowntime: number;
    failureRate: number;
}