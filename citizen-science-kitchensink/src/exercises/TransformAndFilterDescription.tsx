export const TransformAndFilterDescription = <div>
    <h2>Transform & filter</h2>
    <p>Map raw readings to {'{id,type,value,delta}'} where delta = value - previous value.</p>
    <p>Filter out tiny fluctuations (|delta| &lt; threshold).</p>
</div>;
