import {groupBy, mergeMap, bufferTime, map} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {GroupByPerStationDescription} from "../exercises/GroupByPerStationDescription.tsx";
import {getSensorStream} from '../services/api';

interface StationAlert {
  station: string;
  avgTurbidity: number;
  alert: boolean;
}

const ShowStations = ({stations}: {stations: StationAlert[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Per-station turbidity:</strong>
    {stations?.map((s, i) => (
      <div key={i} style={{color: s.alert ? 'orange' : 'inherit'}}>
        {JSON.stringify(s)}
      </div>
    ))}
  </div>
);

export default function GroupByPerStation() {
  const stations = useObservable(() =>
    getSensorStream('buoy-01', 'turbidity', 500).pipe(
      groupBy(r => r.id.split('-')[0]),
      mergeMap(group$ =>
        group$.pipe(
          bufferTime(5000),
          map(readings => {
            const avg = readings.reduce((a, b) => a + b.value, 0) / readings.length;
            return {station: group$.key, avgTurbidity: avg, alert: avg > 20};
          })
        )
      )
    )
  );

  return (<>
    {GroupByPerStationDescription}
    <ShowStations stations={stations ? [stations] : []}/>
  </>);
}
