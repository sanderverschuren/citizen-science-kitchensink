export const CombiningUserActionsSensorsDescription = <div>
    <h2>Combining user actions + sensor streams: verified reports</h2>
    <p>Merge citizen reports with sensor anomalies to create verified incidents: only emit verified incident if both a report and a sensor anomaly occur within 2 minutes (use combineLatest / withLatestFrom + time checks).</p>
</div>;
