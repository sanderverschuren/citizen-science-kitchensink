import {WindowedAggregationDescription} from "./WindowedAggregationDescription.tsx";

interface WindowStats {
  station: string;
  min: number;
  max: number;
  avg: number;
  count: number;
}

const ShowStats = ({stats}: {stats: WindowStats[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>10s window stats:</strong>
    {stats?.map((s, i) => <div key={i}>{JSON.stringify(s)}</div>)}
  </div>
);

export default function WindowedAggregation() {
  // TODO: Use bufferTime or windowTime to aggregate readings
  const stats = [{station: 'buoy-01', min: 14.5, max: 16.2, avg: 15.3, count: 10}];

  return (<>
    {WindowedAggregationDescription}
    <ShowStats stats={stats ?? []}/>
  </>);
}
