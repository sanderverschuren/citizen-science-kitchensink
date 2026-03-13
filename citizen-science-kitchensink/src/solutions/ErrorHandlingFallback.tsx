import {interval, of} from 'rxjs';
import {mergeMap, catchError, retry, take} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {ErrorHandlingFallbackDescription} from "../exercises/ErrorHandlingFallbackDescription.tsx";

interface Reading {
  value: number;
  source: 'real' | 'fallback';
  ts: Date;
}

const fetchReading = () => 
  Math.random() > 0.7 
    ? Promise.reject('Sensor offline')
    : Promise.resolve({value: 15 + Math.random() * 5, source: 'real' as const, ts: new Date()});

const ShowStatus = ({reading, error}: {reading: Reading, error?: string}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    {error && <div style={{color: 'red'}}>Error: {error}</div>}
    <strong>Current reading ({reading?.source}):</strong>
    <div>{JSON.stringify(reading)}</div>
  </div>
);

export default function ErrorHandlingFallback() {
  const reading = useObservable(() =>
    interval(2000).pipe(
      mergeMap(() => fetchReading()),
      retry(2),
      catchError(() => of({value: 15, source: 'fallback' as const, ts: new Date()})),
      take(10)
    )
  );

  return (<>
    {ErrorHandlingFallbackDescription}
    <ShowStatus reading={reading ?? {value: 0, source: 'fallback', ts: new Date()}}/>
  </>);
}
