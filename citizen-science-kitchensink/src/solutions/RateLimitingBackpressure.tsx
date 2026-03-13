import {useState} from "react";
import {Subject, from} from 'rxjs';
import {mergeMap, scan, map} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {RateLimitingBackpressureDescription} from "../exercises/RateLimitingBackpressureDescription.tsx";
import {uploadImage} from '../services/api';
import type {ClassificationResult} from '../services/api';

interface UploadStatus {
  id: string;
  status: 'queued' | 'processing' | 'complete';
  result?: string;
  requestId?: string;
}

const ShowUploads = ({uploads}: {uploads: UploadStatus[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Upload queue (max 5 concurrent):</strong>
    {uploads?.map((u) => (
      <div key={u.id}>
        {u.id}: {u.status} {u.result && `- ${u.result}`} {u.requestId && <span style={{background: '#ffeb3b', padding: '2px 6px', marginLeft: '8px', border: '1px solid #fbc02d', fontWeight: 'bold'}}>[{u.requestId}]</span>}
      </div>
    ))}
  </div>
);

const UploadButton = ({onUpload}: {onUpload: () => void}) => (
  <button onClick={onUpload} style={{padding: '8px 16px', margin: '10px 0'}}>
    Upload Image
  </button>
);

export default function RateLimitingBackpressure() {
  const [upload$] = useState(() => new Subject<string>());
  
  const uploads = useObservable(() =>
    upload$.pipe(
      mergeMap(id => from(uploadImage()).pipe(
        map((r: ClassificationResult) => ({id, status: 'complete' as const, result: r.classification, requestId: r.requestId}))
      ), 5),
      scan((acc, u) => [...acc.slice(-10), u], [] as UploadStatus[])
    ), [] as UploadStatus[], [upload$]
  );

  const handleUpload = () => upload$.next(Date.now().toString());

  return (<>
    {RateLimitingBackpressureDescription}
    <UploadButton onUpload={handleUpload}/>
    <ShowUploads uploads={uploads ?? []}/>
  </>);
}
