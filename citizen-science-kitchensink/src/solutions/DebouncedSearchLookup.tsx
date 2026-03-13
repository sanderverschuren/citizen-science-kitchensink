import {useState} from "react";
import {Subject} from 'rxjs';
import {debounceTime, filter, switchMap} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {DebouncedSearchLookupDescription} from "../exercises/DebouncedSearchLookupDescription.tsx";
import {searchStations} from '../services/api';

const SearchInput = ({onSearch}: {onSearch: (query: string) => void}) => (
  <input
    type="text"
    placeholder="Search stations..."
    onChange={(e) => onSearch(e.target.value)}
    style={{padding: '8px', width: '300px', fontSize: '14px'}}
  />
);

const ShowResults = ({results, requestId}: {results: string[], requestId?: string}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    {requestId && <div style={{background: '#ffeb3b', padding: '8px', marginBottom: '12px', fontWeight: 'bold', border: '2px solid #fbc02d'}}>Request ID: {requestId}</div>}
    <strong>Results:</strong>
    {results?.map((r, i) => <div key={i}>{r}</div>)}
  </div>
);

export default function DebouncedSearchLookup() {
  const [search$] = useState(() => new Subject<string>());
  
  const data = useObservable(() =>
    search$.pipe(
      debounceTime(300),
      filter(q => q.length > 0),
      switchMap(q => searchStations(q))
    ), {requestId: '', results: []}, [search$]
  );

  return (<>
    {DebouncedSearchLookupDescription}
    <SearchInput onSearch={(q) => search$.next(q)}/>
    <ShowResults results={data?.results ?? []} requestId={data?.requestId}/>
  </>);
}
