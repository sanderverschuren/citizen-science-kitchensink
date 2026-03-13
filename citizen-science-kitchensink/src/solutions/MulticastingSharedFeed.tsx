import {map, shareReplay} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {MulticastingSharedFeedDescription} from "../exercises/MulticastingSharedFeedDescription.tsx";
import {getSensorStream} from '../services/api';

interface AcousticReading {
  value: number;
  ts: number;
}

const Waveform = ({reading}: {reading: AcousticReading}) => (
  <div style={{padding: '10px', border: '1px solid #ccc', margin: '5px'}}>
    <strong>Waveform:</strong> {reading?.value.toFixed(2)}
  </div>
);

const DbTicker = ({reading}: {reading: AcousticReading}) => (
  <div style={{padding: '10px', border: '1px solid #ccc', margin: '5px'}}>
    <strong>dB Level:</strong> {reading?.value.toFixed(1)} dB
  </div>
);

const AnomalyDetector = ({reading}: {reading: AcousticReading}) => (
  <div style={{padding: '10px', border: '1px solid #ccc', margin: '5px'}}>
    <strong>Anomaly:</strong> {reading?.value > 80 ? 'DETECTED' : 'Normal'}
  </div>
);

export default function MulticastingSharedFeed() {
  const reading = useObservable(() =>
    getSensorStream('buoy-01', 'acoustic', 1000).pipe(
      map(r => ({value: r.value, ts: r.ts})),
      shareReplay(1)
    )
  );

  return (<>
    {MulticastingSharedFeedDescription}
    <Waveform reading={reading ?? {value: 0, ts: 0}}/>
    <DbTicker reading={reading ?? {value: 0, ts: 0}}/>
    <AnomalyDetector reading={reading ?? {value: 0, ts: 0}}/>
  </>);
}
