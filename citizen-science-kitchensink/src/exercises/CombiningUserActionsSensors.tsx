import {CombiningUserActionsSensorsDescription} from "./CombiningUserActionsSensorsDescription.tsx";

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
  // TODO: Use combineLatest or withLatestFrom to correlate reports with sensor anomalies
  const incidents: VerifiedIncident[] = [];

  const handleReport = () => {
    console.log('Report submitted');
  };

  return (<>
    {CombiningUserActionsSensorsDescription}
    <ReportButton onReport={handleReport}/>
    <ShowIncidents incidents={incidents ?? []}/>
  </>);
}
