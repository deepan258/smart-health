import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const commonOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            display: false,
        },
        tooltip: {
            backgroundColor: '#FFFFFF',
            titleColor: '#1F2937',
            bodyColor: '#6B7280',
            borderColor: '#E5E7EB',
            borderWidth: 1,
            padding: 12,
            displayColors: true,
            usePointStyle: true,
            titleFont: { family: 'Inter', size: 13, weight: '600' },
            bodyFont: { family: 'Inter', size: 12 },
        }
    },
    scales: {
        x: {
            grid: { display: false },
            ticks: {
                color: '#9CA3AF',
                font: { family: 'Inter', size: 11 }
            }
        },
        y: {
            grid: {
                color: '#F3F4F6',
                borderDash: [5, 5],
            },
            ticks: {
                color: '#9CA3AF',
                font: { family: 'Inter', size: 11 },
                maxTicksLimit: 5,
            },
            border: { display: false }
        }
    },
    elements: {
        point: { radius: 0, hoverRadius: 6 }
    }
};

export const HealthLineChart = ({ data, label, color }) => {
    const chartData = {
        labels: data.map((d) => new Date(d.date).toLocaleDateString(undefined, { weekday: 'short' })),
        datasets: [
            {
                label: label,
                data: data.map((d) => d.val),
                borderColor: color,
                borderWidth: 3,
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                    gradient.addColorStop(0, color + '20'); // Light opacity
                    gradient.addColorStop(1, color + '00'); // Zero opacity
                    return gradient;
                },
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#FFFFFF',
                pointBorderColor: color,
                pointBorderWidth: 2,
            },
        ],
    };

    return <Line options={commonOptions} data={chartData} />;
};

export const ActivityBarChart = ({ data }) => {
    const chartData = {
        labels: data.map((d) => new Date(d.date).toLocaleDateString(undefined, { weekday: 'short' })),
        datasets: [
            {
                label: 'Steps',
                data: data.map((d) => d.steps),
                backgroundColor: '#3B82F6',
                borderRadius: 4,
                barThickness: 12,
            },
        ],
    };

    return <Bar options={commonOptions} data={chartData} />;
};
