import {interval} from 'rxjs';
import {bufferTime, map, take} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {WindowedAggregationDescription} from "../exercises/WindowedAggregationDescription.tsx";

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
  const stats = useObservable(() =>
    interval(1000).pipe(
      map(() => 15 + Math.random() * 5),
      bufferTime(10000),
      map(values => ({
        station: 'buoy-01',
        min: Math.min(...values),
        max: Math.max(...values),
        avg: values.reduce((a, b) => a + b, 0) / values.length,
        count: values.length
      })),
      take(5)
    )
  );

  return (<>
    {WindowedAggregationDescription}
    <ShowStats stats={stats ? [stats] : []}/>
  </>);
}
