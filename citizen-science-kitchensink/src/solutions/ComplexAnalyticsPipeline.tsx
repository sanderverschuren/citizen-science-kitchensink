import {interval, merge} from 'rxjs';
import {map, filter, groupBy, mergeMap, bufferTime, scan, take} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {ComplexAnalyticsPipelineDescription} from "../exercises/ComplexAnalyticsPipelineDescription.tsx";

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
  const result = useObservable(() => {
    const temp$ = interval(1000).pipe(map(() => ({station: 'buoy-01', type: 'temp', value: 15 + Math.random() * 10})));
    const turbidity$ = interval(1500).pipe(map(() => ({station: 'buoy-02', type: 'turbidity', value: 10 + Math.random() * 20})));
    
    return merge(temp$, turbidity$).pipe(
      take(50),
      groupBy(r => r.station),
      mergeMap(group$ =>
        group$.pipe(
          bufferTime(5000),
          filter(readings => readings.length > 0),
          map(readings => {
            const avg = readings.reduce((a, b) => a + b.value, 0) / readings.length;
            const anomalyScore = Math.abs(avg - 15);
            return {
              station: group$.key,
              type: readings[0].type,
              severity: anomalyScore > 10 ? 'high' : anomalyScore > 5 ? 'medium' : 'low',
              anomalyScore,
              ts: new Date()
            } as Alert;
          }),
          filter(alert => alert.severity !== 'low')
        )
      ),
      scan((acc, alert) => ({
        alerts: [...acc.alerts.slice(-5), alert],
        stats: {
          totalReadings: acc.stats.totalReadings + 1,
          alertsGenerated: acc.stats.alertsGenerated + 1,
          stationsMonitored: new Set([...acc.stations, alert.station]).size
        },
        stations: [...acc.stations, alert.station]
      }), {alerts: [] as Alert[], stats: {totalReadings: 0, alertsGenerated: 0, stationsMonitored: 0}, stations: [] as string[]})
    );
  });

  return (<>
    {ComplexAnalyticsPipelineDescription}
    <ShowStats stats={result?.stats ?? {totalReadings: 0, alertsGenerated: 0, stationsMonitored: 0}}/>
    <ShowAlerts alerts={result?.alerts ?? []}/>
  </>);
}
