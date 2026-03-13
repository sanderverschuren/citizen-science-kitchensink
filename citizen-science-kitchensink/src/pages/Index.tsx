import { Link } from 'react-router-dom';

export default function Index() {
  return (
    <div>
      <h1>Citizen Science: Real-time Environmental Monitoring</h1>
      <h2>RxJS Exercises</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Exercise</th>
            <th>Solution</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Basic interval</td>
            <td><Link to="/exercise/basic-interval">Exercise</Link></td>
            <td><Link to="/solution/basic-interval">Solution</Link></td>
          </tr>
          <tr>
            <td>FizzBuzz</td>
            <td><Link to="/exercise/simple-map">Exercise</Link></td>
            <td><Link to="/solution/simple-map">Solution</Link></td>
          </tr>
          <tr>
            <td>Simple filter</td>
            <td><Link to="/exercise/simple-filter">Exercise</Link></td>
            <td><Link to="/solution/simple-filter">Solution</Link></td>
          </tr>
          <tr>
            <td>Simulated sensor ticks (basic)</td>
            <td><Link to="/exercise/simulated-sensor-ticks">Exercise</Link></td>
            <td><Link to="/solution/simulated-sensor-ticks">Solution</Link></td>
          </tr>
          <tr>
            <td>Transform & filter</td>
            <td><Link to="/exercise/transform-and-filter">Exercise</Link></td>
            <td><Link to="/solution/transform-and-filter">Solution</Link></td>
          </tr>
          <tr>
            <td>Multi-sensor merge</td>
            <td><Link to="/exercise/multi-sensor-merge">Exercise</Link></td>
            <td><Link to="/solution/multi-sensor-merge">Solution</Link></td>
          </tr>
          <tr>
            <td>Debounced search / lookup</td>
            <td><Link to="/exercise/debounced-search-lookup">Exercise</Link></td>
            <td><Link to="/solution/debounced-search-lookup">Solution</Link></td>
          </tr>
          <tr>
            <td>Debounced search with deduplication</td>
            <td><Link to="/exercise/debounced-search-deduplication">Exercise</Link></td>
            <td><Link to="/solution/debounced-search-deduplication">Solution</Link></td>
          </tr>
          <tr>
            <td>SwitchMap for latest-only requests</td>
            <td><Link to="/exercise/switchmap-latest-only">Exercise</Link></td>
            <td><Link to="/solution/switchmap-latest-only">Solution</Link></td>
          </tr>
          <tr>
            <td>Windowed aggregation (per-station)</td>
            <td><Link to="/exercise/windowed-aggregation">Exercise</Link></td>
            <td><Link to="/solution/windowed-aggregation">Solution</Link></td>
          </tr>
          <tr>
            <td>Throttle/sample for UI</td>
            <td><Link to="/exercise/throttle-sample-ui">Exercise</Link></td>
            <td><Link to="/solution/throttle-sample-ui">Solution</Link></td>
          </tr>
          <tr>
            <td>Error handling & fallback feed</td>
            <td><Link to="/exercise/error-handling-fallback">Exercise</Link></td>
            <td><Link to="/solution/error-handling-fallback">Solution</Link></td>
          </tr>
          <tr>
            <td>Stateful scan: running environmental baseline</td>
            <td><Link to="/exercise/stateful-scan-baseline">Exercise</Link></td>
            <td><Link to="/solution/stateful-scan-baseline">Solution</Link></td>
          </tr>
          <tr>
            <td>Multicasting shared feed</td>
            <td><Link to="/exercise/multicasting-shared-feed">Exercise</Link></td>
            <td><Link to="/solution/multicasting-shared-feed">Solution</Link></td>
          </tr>
          <tr>
            <td>groupBy per-station processing</td>
            <td><Link to="/exercise/groupby-per-station">Exercise</Link></td>
            <td><Link to="/solution/groupby-per-station">Solution</Link></td>
          </tr>
          <tr>
            <td>Pattern detection using bufferCount/pairwise</td>
            <td><Link to="/exercise/pattern-detection">Exercise</Link></td>
            <td><Link to="/solution/pattern-detection">Solution</Link></td>
          </tr>
          <tr>
            <td>Rate limiting & backpressure for uploads</td>
            <td><Link to="/exercise/rate-limiting-backpressure">Exercise</Link></td>
            <td><Link to="/solution/rate-limiting-backpressure">Solution</Link></td>
          </tr>
          <tr>
            <td>Combining user actions + sensor streams: verified reports</td>
            <td><Link to="/exercise/combining-user-actions-sensors">Exercise</Link></td>
            <td><Link to="/solution/combining-user-actions-sensors">Solution</Link></td>
          </tr>
          <tr>
            <td>Optimistic UI with rollback</td>
            <td><Link to="/exercise/optimistic-ui-rollback">Exercise</Link></td>
            <td><Link to="/solution/optimistic-ui-rollback">Solution</Link></td>
          </tr>
          <tr>
            <td>Real-time visualization sampling with animation frames</td>
            <td><Link to="/exercise/realtime-visualization-sampling">Exercise</Link></td>
            <td><Link to="/solution/realtime-visualization-sampling">Solution</Link></td>
          </tr>
          <tr>
            <td>Persistence and replay</td>
            <td><Link to="/exercise/persistence-and-replay">Exercise</Link></td>
            <td><Link to="/solution/persistence-and-replay">Solution</Link></td>
          </tr>
          <tr>
            <td>Testing streams with TestScheduler</td>
            <td><Link to="/exercise/testing-streams">Exercise</Link></td>
            <td><Link to="/solution/testing-streams">Solution</Link></td>
          </tr>
          <tr>
            <td>Complex analytics pipeline (end-to-end)</td>
            <td><Link to="/exercise/complex-analytics-pipeline">Exercise</Link></td>
            <td><Link to="/solution/complex-analytics-pipeline">Solution</Link></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
