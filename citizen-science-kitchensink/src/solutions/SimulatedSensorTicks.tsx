import {scan} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {SimulatedSensorTicksDescription} from "../exercises/SimulatedSensorTicksDescription.tsx";
import {getSensorStream} from '../services/api';
import type {SensorReading} from '../services/api';

const ShowReadings = ({readings}: {readings: SensorReading[]}) => {
    return <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
        <strong>Last 10 readings (check console for all):</strong>
        {readings?.map((r, i) => <div key={`${r.id}-${i}`}>{JSON.stringify(r)}</div>)}
    </div>;
}

export default function SimulatedSensorTicks() {
    const readings = useObservable(() =>
        getSensorStream('buoy-01', 'temp', 1000).pipe(
            scan((acc, reading) => {
                console.log(reading);
                return [...acc.slice(-9), reading];
            }, [] as SensorReading[])
        ), []
    );

    return (<>
        {SimulatedSensorTicksDescription}
        <ShowReadings readings={readings ?? []}/>
    </>)
}
