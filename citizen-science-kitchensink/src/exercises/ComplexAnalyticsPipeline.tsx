import {ComplexAnalyticsPipelineDescription} from "./ComplexAnalyticsPipelineDescription.tsx";

interface Alert {
  station: string;
  type: string;
  severity: 'low' | 'medium' | 'high';
  anomalyScore: number;
  ts: Date;
}

interface PipelineStats {
  totalReadings: number;
  alertsGenerated: number;
  stationsMonitored: number;
}

const ShowAlerts = ({alerts}: {alerts: Alert[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Alerts feed:</strong>
    {alerts?.map((a, i) => (
      <div key={i} style={{color: a.severity === 'high' ? 'red' : a.severity === 'medium' ? 'orange' : 'yellow'}}>
        {JSON.stringify(a)}
      </div>
    ))}
  </div>
);

const ShowStats = ({stats}: {stats: PipelineStats}) => (
  <div style={{marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Pipeline stats:</strong>
    <div>Total readings: {stats.totalReadings}</div>
    <div>Alerts generated: {stats.alertsGenerated}</div>
    <div>Stations monitored: {stats.stationsMonitored}</div>
  </div>
);

export default function ComplexAnalyticsPipeline() {
  // TODO: Build end-to-end pipeline with merge, filter, groupBy, scan, distinct, etc.
  const alerts: Alert[] = [];
  const stats = {totalReadings: 0, alertsGenerated: 0, stationsMonitored: 0};

  return (<>
    {ComplexAnalyticsPipelineDescription}
    <ShowStats stats={stats}/>
    <ShowAlerts alerts={alerts ?? []}/>
  </>);
}
