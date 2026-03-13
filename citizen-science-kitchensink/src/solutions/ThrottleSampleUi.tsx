import {interval} from 'rxjs';
import {map, throttleTime, take} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {ThrottleSampleUiDescription} from "../exercises/ThrottleSampleUiDescription.tsx";

interface NoiseReading {
  value: number;
  ts: Date;
}

const ShowNoise = ({reading}: {reading: NoiseReading}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '14px'}}>
    <strong>Current Noise Level:</strong>
    <div style={{fontSize: '24px', margin: '10px 0'}}>{reading?.value.toFixed(2)} dB</div>
    <div style={{fontSize: '12px', color: '#666'}}>{reading?.ts.toLocaleTimeString()}</div>
  </div>
);

export default function ThrottleSampleUi() {
  const reading = useObservable(() =>
    interval(50).pipe(
      map(() => ({value: 60 + Math.random() * 20, ts: new Date()})),
      throttleTime(250),
      take(40)
    )
  );

  return (<>
    {ThrottleSampleUiDescription}
    <ShowNoise reading={reading ?? {value: 0, ts: new Date()}}/>
  </>);
}
