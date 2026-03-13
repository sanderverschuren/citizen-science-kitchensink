import {GroupByPerStationDescription} from "./GroupByPerStationDescription.tsx";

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
  // TODO: Use getSensorStream with groupBy to process each station separately
  const stations = [{station: 'buoy-01', avgTurbidity: 12.5, alert: false}];

  return (<>
    {GroupByPerStationDescription}
    <ShowStations stations={stations ?? []}/>
  </>);
}
