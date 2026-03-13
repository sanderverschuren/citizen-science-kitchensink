import {TestingStreamsDescription} from "../exercises/TestingStreamsDescription.tsx";

const TestExample = () => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px', padding: '10px', backgroundColor: '#f5f5f5'}}>
    <strong>Example test structure:</strong>
    <pre style={{margin: '10px 0'}}>{`
import { TestScheduler } from 'rxjs/testing';
import { debounceTime } from 'rxjs/operators';

describe('Stream tests', () => {
  let scheduler: TestScheduler;

  beforeEach(() => {
    scheduler = new TestScheduler((actual, expected) => {
      expect(actual).toEqual(expected);
    });
  });

  it('should debounce search input', () => {
    scheduler.run(({ cold, expectObservable }) => {
      const input$ = cold('a-b-c---|');
      const expected = '   ------c-|';
      const result$ = input$.pipe(debounceTime(30, scheduler));
      expectObservable(result$).toBe(expected);
    });
  });
});
    `}</pre>
  </div>
);

export default function TestingStreams() {
  return (<>
    {TestingStreamsDescription}
    <TestExample />
  </>);
}
