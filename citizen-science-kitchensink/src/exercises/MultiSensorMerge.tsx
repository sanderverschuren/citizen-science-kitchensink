import {MultiSensorMergeDescription} from "./MultiSensorMergeDescription.tsx";
import type {SensorReading} from '../services/api';

const ShowReadings = ({readings}: {readings: SensorReading[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Merged sensor feed:</strong>
    {readings?.map((r, i) => <div key={i}>{JSON.stringify(r)}</div>)}
  </div>
);

export default function MultiSensorMerge() {
  // TODO: Use merge to combine temp, turbidity, and acoustic streams from getSensorStream
  const readings = [{id: '1', type: 'temp', value: 15.2, ts: 0}] as SensorReading[];

  return (<>
    {MultiSensorMergeDescription}
    <ShowReadings readings={readings ?? []}/>
  </>);
}
