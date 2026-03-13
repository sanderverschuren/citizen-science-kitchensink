export const MulticastingSharedFeedDescription = <div>
    <h2>Multicasting shared feed</h2>
    <p>Create one underlying acoustic feed used by a waveform chart, a dB ticker, and an anomaly detector. Use shareReplay({'{bufferSize:1, refCount:true}'}) so late subscribers get latest sample and only one backend connection exists.</p>
</div>;
