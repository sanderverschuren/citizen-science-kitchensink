import {RateLimitingBackpressureDescription} from "./RateLimitingBackpressureDescription.tsx";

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
        {u.id}: {u.status} {u.result && `- ${u.result}`} {u.requestId && `[${u.requestId}]`}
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
  // TODO: Use mergeMap with concurrency=5 and uploadImage from api.ts
  const uploads: UploadStatus[] = [{id: '1', status: 'complete', result: 'plankton-A'}];

  const handleUpload = () => {
    console.log('Upload triggered');
  };

  return (<>
    {RateLimitingBackpressureDescription}
    <UploadButton onUpload={handleUpload}/>
    <ShowUploads uploads={uploads ?? []}/>
  </>);
}
