import {MulticastingSharedFeedDescription} from "./MulticastingSharedFeedDescription.tsx";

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
  // TODO: Use getSensorStream with shareReplay to share one feed across multiple subscribers
  const reading = {value: 65.3, ts: 0};

  return (<>
    {MulticastingSharedFeedDescription}
    <Waveform reading={reading}/>
    <DbTicker reading={reading}/>
    <AnomalyDetector reading={reading}/>
  </>);
}
