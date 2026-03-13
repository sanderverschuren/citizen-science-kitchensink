import {ErrorHandlingFallbackDescription} from "./ErrorHandlingFallbackDescription.tsx";

interface Reading {
  value: number;
  source: 'real' | 'fallback';
  ts: Date;
}

const ShowStatus = ({reading, error}: {reading: Reading, error?: string}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    {error && <div style={{color: 'red'}}>Error: {error}</div>}
    <strong>Current reading ({reading?.source}):</strong>
    <div>{JSON.stringify(reading)}</div>
  </div>
);

export default function ErrorHandlingFallback() {
  // TODO: Use catchError, retryWhen with exponential backoff
  const reading = {value: 15.2, source: 'real' as const, ts: new Date()};

  return (<>
    {ErrorHandlingFallbackDescription}
    <ShowStatus reading={reading}/>
  </>);
}
