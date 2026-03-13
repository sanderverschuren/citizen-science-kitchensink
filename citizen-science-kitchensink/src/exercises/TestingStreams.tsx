import {TestingStreamsDescription} from "./TestingStreamsDescription.tsx";

const TestExample = () => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px', padding: '10px', backgroundColor: '#f5f5f5'}}>
    <strong>Example test structure:</strong>
    <pre style={{margin: '10px 0'}}>{`
import { TestScheduler } from 'rxjs/testing';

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
      const expected = '   ---c---|';
      // TODO: Add debounce logic
      expectObservable(input$).toBe(expected);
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
