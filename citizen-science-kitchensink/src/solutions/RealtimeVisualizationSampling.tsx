import {interval, animationFrameScheduler} from 'rxjs';
import {map, observeOn, scan, take} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {RealtimeVisualizationSamplingDescription} from "../exercises/RealtimeVisualizationSamplingDescription.tsx";

interface WaveformData {
  values: number[];
  ts: Date;
}

const WaveformChart = ({data}: {data: WaveformData}) => (
  <div style={{marginTop: '20px', padding: '10px', border: '1px solid #ccc'}}>
    <strong>Waveform (60s window):</strong>
    <div style={{display: 'flex', alignItems: 'flex-end', height: '100px', gap: '2px', marginTop: '10px'}}>
      {data?.values.slice(-60).map((v, i) => (
        <div
          key={i}
          style={{
            width: '3px',
            height: `${v}%`,
            backgroundColor: '#4CAF50',
          }}
        />
      ))}
    </div>
    <div style={{fontSize: '12px', marginTop: '5px', color: '#666'}}>
      {data?.ts.toLocaleTimeString()}
    </div>
  </div>
);

export default function RealtimeVisualizationSampling() {
  const data = useObservable(() =>
    interval(100).pipe(
      map(() => 30 + Math.random() * 70),
      observeOn(animationFrameScheduler),
      scan((acc, value) => ({
        values: [...acc.values.slice(-59), value],
        ts: new Date()
      }), {values: [], ts: new Date()} as WaveformData),
      take(100)
    )
  );

  return (<>
    {RealtimeVisualizationSamplingDescription}
    <WaveformChart data={data ?? {values: [], ts: new Date()}}/>
  </>);
}
