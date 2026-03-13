import {SimulatedSensorTicksDescription} from "./SimulatedSensorTicksDescription.tsx";

interface ShowReadingsProps {
    readings: Reading[];
}

interface Reading {
    id: number;
    stationId: string;
    type: string;
    value: number;
    ts: Date
}

const ShowReadings = ({readings}: ShowReadingsProps) => {
    return <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
        <strong>Last 10 readings (check console for all):</strong>
        {readings?.map((r) => <div key={r.id}>{JSON.stringify(r)}</div>)}
    </div>;
}

export default function SimulatedSensorTicks() {
    // TODO: Replace this. You'll need the following: interval, pipe, map and *scan*
    // const readings = useObservable(() => ...)`
    const readings = [{
        id: 1,
        stationId: 'buoy-01',
        type: 'temp',
        value: 15,
        ts: new Date()
    }];

    return (<>
        {SimulatedSensorTicksDescription}
        <ShowReadings readings={readings ?? []}/>
    </>)
}
