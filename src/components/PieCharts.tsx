import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export const PieCharts = ({data}:{data:any}) =>
{
    return (
        <div className="not-content" style={{height:"400px"}}>
            <Pie data={data} />
        </div>);
}
