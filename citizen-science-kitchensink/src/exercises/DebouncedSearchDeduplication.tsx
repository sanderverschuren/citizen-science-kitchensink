import {useState} from "react";
import {DebouncedSearchDeduplicationDescription} from "./DebouncedSearchDeduplicationDescription.tsx";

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

export default function DebouncedSearchDeduplication() {
  const [results, setResults] = useState<string[]>([]);
  const [requestId, setRequestId] = useState<string>();

  // TODO: Use debounceTime, filter, distinctUntilChanged, switchMap with searchStations from api.ts
  const handleSearch = (query: string) => {
    console.log('Search:', query);
    setResults(['buoy-01', 'buoy-02']);
    setRequestId('demo-' + Date.now());
  };

  return (<>
    {DebouncedSearchDeduplicationDescription}
    <SearchInput onSearch={handleSearch}/>
    <ShowResults results={results} requestId={requestId}/>
  </>);
}
