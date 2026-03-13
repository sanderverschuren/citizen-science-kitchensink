export const RateLimitingBackpressureDescription = <div>
    <h2>Rate limiting & backpressure for uploads</h2>
    <p>Citizen scientists can upload images for plankton classification quickly. Backend supports 5 concurrent classifier jobs. Use mergeMap with concurrency=5 to process, queue remaining; use concatMap for uploads that must preserve order.</p>
</div>;
