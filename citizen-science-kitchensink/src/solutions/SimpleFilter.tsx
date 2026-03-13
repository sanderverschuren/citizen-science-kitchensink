import {interval} from 'rxjs';
import {filter} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {SimpleFilterDescription} from "../exercises/SimpleFilterDescription.tsx";

export default function SimpleFilter() {
    const evenNumber = useObservable(() => 
        interval(500).pipe(
            filter(n => n % 2 === 0)
        ), 0
    );

    return (<>
        {SimpleFilterDescription}
        <div style={{marginTop: '20px', fontSize: '24px'}}>
            Even number: {evenNumber}
        </div>
    </>)
}
