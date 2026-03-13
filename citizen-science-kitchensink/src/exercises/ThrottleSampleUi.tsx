import {ThrottleSampleUiDescription} from "./ThrottleSampleUiDescription.tsx";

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
  // TODO: Use throttleTime or sample to reduce UI updates to 4Hz
  const reading = {value: 65.3, ts: new Date()};

  return (<>
    {ThrottleSampleUiDescription}
    <ShowNoise reading={reading}/>
  </>);
}
