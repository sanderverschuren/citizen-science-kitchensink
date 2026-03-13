import {StatefulScanBaselineDescription} from "./StatefulScanBaselineDescription.tsx";

interface BaselineState {
  station: string;
  baseline: number;
  current: number;
  isAnomaly: boolean;
}

const ShowBaseline = ({states}: {states: BaselineState[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Baseline tracking:</strong>
    {states?.map((s, i) => (
      <div key={i} style={{color: s.isAnomaly ? 'red' : 'inherit'}}>
        {JSON.stringify(s)}
      </div>
    ))}
  </div>
);

export default function StatefulScanBaseline() {
  // TODO: Use scan to compute running EMA baseline and detect anomalies
  const states = [{station: 'buoy-01', baseline: 15.0, current: 15.2, isAnomaly: false}];

  return (<>
    {StatefulScanBaselineDescription}
    <ShowBaseline states={states ?? []}/>
  </>);
}
