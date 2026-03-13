import {merge} from 'rxjs';
import {scan} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {MultiSensorMergeDescription} from "../exercises/MultiSensorMergeDescription.tsx";
import {getSensorStream} from '../services/api';
import type {SensorReading} from '../services/api';

const ShowReadings = ({readings}: {readings: SensorReading[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Merged sensor feed:</strong>
    {readings?.map((r, i) => <div key={i}>{JSON.stringify(r)}</div>)}
  </div>
);

export default function MultiSensorMerge() {
  const readings = useObservable(() => {
    const temp$ = getSensorStream('buoy-01', 'temp', 1000);
    const turbidity$ = getSensorStream('buoy-01', 'turbidity', 1500);
    const acoustic$ = getSensorStream('buoy-01', 'acoustic', 800);
    
    return merge(temp$, turbidity$, acoustic$).pipe(
      scan((acc, r) => [...acc.slice(-10), r], [] as SensorReading[])
    );
  }, []);

  return (<>
    {MultiSensorMergeDescription}
    <ShowReadings readings={readings ?? []}/>
  </>);
}
