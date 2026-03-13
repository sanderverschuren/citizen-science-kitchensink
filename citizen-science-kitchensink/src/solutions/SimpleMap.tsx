import {interval} from 'rxjs';
import {map} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {SimpleMapDescription} from "../exercises/SimpleMapDescription.tsx";

export default function SimpleMap() {
    const result = useObservable(() => 
        interval(1000).pipe(
            map(n => {
                const num = n + 1;
                if (num % 15 === 0) return 'FizzBuzz';
                if (num % 3 === 0) return 'Fizz';
                if (num % 5 === 0) return 'Buzz';
                return num;
            })
        ), 0
    );

    return (<>
        {SimpleMapDescription}
        <div style={{marginTop: '20px', fontSize: '24px'}}>
            {result}
        </div>
    </>)
}
