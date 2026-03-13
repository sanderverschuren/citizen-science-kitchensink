import {useState} from "react";
import {Subject, merge, from} from 'rxjs';
import {mergeMap, map, scan, catchError} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {OptimisticUiRollbackDescription} from "../exercises/OptimisticUiRollbackDescription.tsx";
import {flagNoise} from '../services/api';

interface FlaggedSource {
  id: string;
  source: string;
  status: 'pending' | 'confirmed' | 'rejected';
  requestId?: string;
}

const ShowFlags = ({flags}: {flags: FlaggedSource[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Flagged sources:</strong>
    {flags?.map((f) => (
      <div key={f.id} style={{color: f.status === 'rejected' ? 'red' : f.status === 'confirmed' ? 'green' : 'orange'}}>
        {f.source} - {f.status} {f.requestId && <span style={{background: '#ffeb3b', padding: '2px 6px', marginLeft: '8px', border: '1px solid #fbc02d', fontWeight: 'bold'}}>[{f.requestId}]</span>}
      </div>
    ))}
  </div>
);

const FlagButton = ({onFlag}: {onFlag: () => void}) => (
  <button onClick={onFlag} style={{padding: '8px 16px', margin: '10px 0'}}>
    Flag Noise Source
  </button>
);

export default function OptimisticUiRollback() {
  const [flag$] = useState(() => new Subject<FlaggedSource>());
  
  const flags = useObservable(() =>
    merge(
      flag$,
      flag$.pipe(
        mergeMap(f => from(flagNoise('buoy-01', f.source)).pipe(
          map(result => ({...f, status: result.confirmed ? 'confirmed' as const : 'rejected' as const, requestId: result.requestId})),
          catchError(() => [{...f, status: 'rejected' as const}])
        ))
      )
    ).pipe(
      scan((acc, f) => {
        const existing = acc.find(x => x.id === f.id);
        return existing ? acc.map(x => x.id === f.id ? f : x) : [...acc, f];
      }, [] as FlaggedSource[])
    ), [] as FlaggedSource[], [flag$]
  );

  const handleFlag = () => {
    flag$.next({id: Date.now().toString(), source: 'boat-engine', status: 'pending'});
  };

  return (<>
    {OptimisticUiRollbackDescription}
    <FlagButton onFlag={handleFlag}/>
    <ShowFlags flags={flags ?? []}/>
  </>);
}
