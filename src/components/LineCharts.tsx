import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const options:ChartOptions<"line"> = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Score by user rank',
    },
  },
  scales:{
    x:{
      type:'logarithmic'
    }
  }
};

export const LineCharts = ({data}:{data:any}) =>
{
    return (
        <div className="not-content">
            <Line options={options} data={data} />
        </div>);
}
