import {interval} from 'rxjs';
import {map, scan, take} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {StatefulScanBaselineDescription} from "../exercises/StatefulScanBaselineDescription.tsx";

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
  const states = useObservable(() =>
    interval(1000).pipe(
      map(() => 15 + Math.random() * 10),
      scan((acc, current) => {
        const baseline = acc.baseline * 0.9 + current * 0.1;
        return {
          station: 'buoy-01',
          baseline,
          current,
          isAnomaly: Math.abs(current - baseline) > 3
        };
      }, {station: 'buoy-01', baseline: 15, current: 15, isAnomaly: false}),
      take(20),
      scan((acc, state) => [...acc.slice(-10), state], [] as BaselineState[])
    ), []
  );

  return (<>
    {StatefulScanBaselineDescription}
    <ShowBaseline states={states ?? []}/>
  </>);
}
