import {RealtimeVisualizationSamplingDescription} from "./RealtimeVisualizationSamplingDescription.tsx";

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
  // TODO: Use animationFrameScheduler to sync with browser rendering
  const data = {values: [50, 60, 55, 70, 65], ts: new Date()};

  return (<>
    {RealtimeVisualizationSamplingDescription}
    <WaveformChart data={data}/>
  </>);
}
