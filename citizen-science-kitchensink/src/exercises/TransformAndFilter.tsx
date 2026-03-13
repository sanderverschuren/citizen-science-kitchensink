import {TransformAndFilterDescription} from "./TransformAndFilterDescription.tsx";
import type {SensorReading} from '../services/api';

interface Reading extends SensorReading {
  delta: number;
}

const ShowReadings = ({readings}: {readings: Reading[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Filtered readings (|delta| ≥ 0.5):</strong>
    {readings?.map((r) => <div key={r.id}>{JSON.stringify(r)}</div>)}
  </div>
);

export default function TransformAndFilter() {
  // TODO: Use getSensorStream, map to add delta, filter by threshold
  const readings = [{id: '1', type: 'temp', value: 15.2, delta: 0.8, ts: 0}] as Reading[];

  return (<>
    {TransformAndFilterDescription}
    <ShowReadings readings={readings ?? []}/>
  </>);
}
