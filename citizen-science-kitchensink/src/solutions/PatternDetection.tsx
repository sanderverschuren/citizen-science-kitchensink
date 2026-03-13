import {interval} from 'rxjs';
import {map, bufferCount, filter, take, scan} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {PatternDetectionDescription} from "../exercises/PatternDetectionDescription.tsx";

interface BloomAlert {
  station: string;
  pattern: string;
  ts: Date;
}

const ShowAlerts = ({alerts}: {alerts: BloomAlert[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Bloom alerts:</strong>
    {alerts?.length === 0 && <div>No patterns detected</div>}
    {alerts?.map((a, i) => (
      <div key={i} style={{color: 'red'}}>
        {JSON.stringify(a)}
      </div>
    ))}
  </div>
);

export default function PatternDetection() {
  const alerts = useObservable(() =>
    interval(1000).pipe(
      map(() => ({station: 'buoy-01', turbidity: 10 + Math.random() * 20})),
      bufferCount(3, 1),
      filter(readings => {
        const [a, b, c] = readings.map(r => r.turbidity);
        return b > a * 1.5 && c > b * 1.5;
      }),
      map(() => ({station: 'buoy-01', pattern: 'spike-detected', ts: new Date()})),
      take(5),
      scan((acc, alert) => [...acc, alert], [] as BloomAlert[])
    ), []
  );

  return (<>
    {PatternDetectionDescription}
    <ShowAlerts alerts={alerts ?? []}/>
  </>);
}
