export const ErrorHandlingFallbackDescription = <div>
    <h2>Error handling & fallback feed</h2>
    <p>Simulate intermittent sensor disconnects. On error, switch to a fallback simulated dataset for 15s, then retry real feed with exponential backoff (retryWhen + scan + delay).</p>
</div>;
