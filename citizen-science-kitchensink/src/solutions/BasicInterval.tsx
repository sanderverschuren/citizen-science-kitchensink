import {interval} from 'rxjs';
import {useObservable} from 'rxjs-hooks';
import {BasicIntervalDescription} from "../exercises/BasicIntervalDescription.tsx";

export default function BasicInterval() {
    const count = useObservable(() => interval(1000), 0);

    return (<>
        {BasicIntervalDescription}
        <div style={{marginTop: '20px', fontSize: '24px'}}>
            Count: {count}
        </div>
    </>)
}
