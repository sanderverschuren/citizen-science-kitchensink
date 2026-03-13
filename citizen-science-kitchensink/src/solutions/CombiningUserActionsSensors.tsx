import {useState} from "react";
import {Subject, interval} from 'rxjs';
import {map, withLatestFrom, scan} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {CombiningUserActionsSensorsDescription} from "../exercises/CombiningUserActionsSensorsDescription.tsx";

interface VerifiedIncident {
  station: string;
  reportTs: Date;
  anomalyTs: Date;
  verified: boolean;
}

const ShowIncidents = ({incidents}: {incidents: VerifiedIncident[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Verified incidents:</strong>
    {incidents?.length === 0 && <div>No verified incidents</div>}
    {incidents?.map((i, idx) => (
      <div key={idx} style={{color: i.verified ? 'green' : 'gray'}}>
        {JSON.stringify(i)}
      </div>
    ))}
  </div>
);

const ReportButton = ({onReport}: {onReport: () => void}) => (
  <button onClick={onReport} style={{padding: '8px 16px', margin: '10px 0'}}>
    Submit Report
  </button>
);

export default function CombiningUserActionsSensors() {
  const [report$] = useState(() => new Subject<void>());
  
  const incidents = useObservable(() => {
    const anomalies$ = interval(3000).pipe(
      map(() => ({station: 'buoy-01', value: 80 + Math.random() * 20, ts: new Date()}))
    );
    
    return report$.pipe(
      withLatestFrom(anomalies$),
      map(([_, anomaly]) => ({
        station: anomaly.station,
        reportTs: new Date(),
        anomalyTs: anomaly.ts,
        verified: true
      })),
      scan((acc, i) => [...acc, i], [] as VerifiedIncident[])
    );
  }, [] as VerifiedIncident[], [report$]);

  return (<>
    {CombiningUserActionsSensorsDescription}
    <ReportButton onReport={() => report$.next()}/>
    <ShowIncidents incidents={incidents ?? []}/>
  </>);
}
