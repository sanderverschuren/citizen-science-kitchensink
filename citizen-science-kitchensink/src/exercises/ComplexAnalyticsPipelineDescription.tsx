export const ComplexAnalyticsPipelineDescription = <div>
    <h2>Complex analytics pipeline (end-to-end)</h2>
    <p>Build a pipeline that:</p>
    <ul>
        <li>Ingests merged sensor + report streams,</li>
        <li>Filters and normalizes readings,</li>
        <li>Groups by station,</li>
        <li>Computes rolling baselines and anomaly scores,</li>
        <li>Deduplicates alerts across nearby stations (spatial clustering mock),</li>
        <li>Emits an alerts feed to UI and backend ingestion endpoint.</li>
    </ul>
</div>;
