import {BasicIntervalDescription} from "./BasicIntervalDescription.tsx";

export default function BasicInterval() {
    // TODO: Use interval() and useObservable() to create a counter
    const count = 0;

    return (<>
        {BasicIntervalDescription}
        <div style={{marginTop: '20px', fontSize: '24px'}}>
            Count: {count}
        </div>
    </>)
}
