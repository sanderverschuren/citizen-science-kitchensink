import {SimpleFilterDescription} from "./SimpleFilterDescription.tsx";

export default function SimpleFilter() {
    // TODO: Use interval(), pipe(), and filter() to show only even numbers
    const evenNumber = 0;

    return (<>
        {SimpleFilterDescription}
        <div style={{marginTop: '20px', fontSize: '24px'}}>
            Even number: {evenNumber}
        </div>
    </>)
}
