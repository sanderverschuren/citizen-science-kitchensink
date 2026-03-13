import {PatternDetectionDescription} from "./PatternDetectionDescription.tsx";

interface BloomAlert {
  station: string;
  pattern: string;
  ts: Date;
}

const ShowAlerts = ({alerts}: {alerts: BloomAlert[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Bloom alerts:</strong>
    {alerts?.length === 0 && <div>No patterns detected</div>}
    {alerts?.map((a, i) => (
      <div key={i} style={{color: 'red'}}>
        {JSON.stringify(a)}
      </div>
    ))}
  </div>
);

export default function PatternDetection() {
  // TODO: Use bufferCount or pairwise to detect spike patterns
  const alerts: BloomAlert[] = [];

  return (<>
    {PatternDetectionDescription}
    <ShowAlerts alerts={alerts ?? []}/>
  </>);
}
