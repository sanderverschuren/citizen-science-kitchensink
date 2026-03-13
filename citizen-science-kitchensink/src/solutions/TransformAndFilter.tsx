import {filter, scan, map} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {TransformAndFilterDescription} from "../exercises/TransformAndFilterDescription.tsx";
import {getSensorStream} from '../services/api';
import type {SensorReading} from '../services/api';

interface Reading extends SensorReading {
  delta: number;
}

const ShowReadings = ({readings}: {readings: Reading[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Filtered readings (|delta| ≥ 0.5):</strong>
    {readings?.map((r, i) => <div key={`${r.id}-${i}`}>{JSON.stringify(r)}</div>)}
  </div>
);

export default function TransformAndFilter() {
  const readings = useObservable(() =>
    getSensorStream('buoy-01', 'temp', 1000).pipe(
      map((r) => ({...r, delta: (Math.random() - 0.5) * 2})),
      filter((r) => Math.abs(r.delta) >= 0.5),
      scan((acc, r) => [...acc.slice(-10), r], [] as Reading[])
    ), []
  );

  return (<>
    {TransformAndFilterDescription}
    <ShowReadings readings={readings ?? []}/>
  </>);
}
