import {Route} from "react-router-dom";
import BasicInterval from "./BasicInterval.tsx";
import SimpleMap from "./SimpleMap.tsx";
import SimpleFilter from "./SimpleFilter.tsx";
import SimulatedSensorTicks from "./SimulatedSensorTicks.tsx";
import TransformAndFilter from "./TransformAndFilter.tsx";
import MultiSensorMerge from "./MultiSensorMerge.tsx";
import DebouncedSearchLookup from "./DebouncedSearchLookup.tsx";
import DebouncedSearchDeduplication from "./DebouncedSearchDeduplication.tsx";
import SwitchMapLatestOnly from "./SwitchMapLatestOnly.tsx";
import WindowedAggregation from "./WindowedAggregation.tsx";
import ThrottleSampleUi from "./ThrottleSampleUi.tsx";
import ErrorHandlingFallback from "./ErrorHandlingFallback.tsx";
import StatefulScanBaseline from "./StatefulScanBaseline.tsx";
import MulticastingSharedFeed from "./MulticastingSharedFeed.tsx";
import GroupByPerStation from "./GroupByPerStation.tsx";
import PatternDetection from "./PatternDetection.tsx";
import RateLimitingBackpressure from "./RateLimitingBackpressure.tsx";
import CombiningUserActionsSensors from "./CombiningUserActionsSensors.tsx";
import OptimisticUiRollback from "./OptimisticUiRollback.tsx";
import RealtimeVisualizationSampling from "./RealtimeVisualizationSampling.tsx";
import PersistenceAndReplay from "./PersistenceAndReplay.tsx";
import TestingStreams from "./TestingStreams.tsx";
import ComplexAnalyticsPipeline from "./ComplexAnalyticsPipeline.tsx";

export const exerciseRoutes = () =>
    <>
        <Route path="/exercise/basic-interval" element={<BasicInterval/>}/>
        <Route path="/exercise/simple-map" element={<SimpleMap/>}/>
        <Route path="/exercise/simple-filter" element={<SimpleFilter/>}/>
        <Route path="/exercise/simulated-sensor-ticks" element={<SimulatedSensorTicks/>}/>
        <Route path="/exercise/transform-and-filter" element={<TransformAndFilter/>}/>
        <Route path="/exercise/multi-sensor-merge" element={<MultiSensorMerge/>}/>
        <Route path="/exercise/debounced-search-lookup" element={<DebouncedSearchLookup/>}/>
        <Route path="/exercise/debounced-search-deduplication" element={<DebouncedSearchDeduplication/>}/>
        <Route path="/exercise/switchmap-latest-only" element={<SwitchMapLatestOnly/>}/>
        <Route path="/exercise/windowed-aggregation" element={<WindowedAggregation/>}/>
        <Route path="/exercise/throttle-sample-ui" element={<ThrottleSampleUi/>}/>
        <Route path="/exercise/error-handling-fallback" element={<ErrorHandlingFallback/>}/>
        <Route path="/exercise/stateful-scan-baseline" element={<StatefulScanBaseline/>}/>
        <Route path="/exercise/multicasting-shared-feed" element={<MulticastingSharedFeed/>}/>
        <Route path="/exercise/groupby-per-station" element={<GroupByPerStation/>}/>
        <Route path="/exercise/pattern-detection" element={<PatternDetection/>}/>
        <Route path="/exercise/rate-limiting-backpressure" element={<RateLimitingBackpressure/>}/>
        <Route path="/exercise/combining-user-actions-sensors" element={<CombiningUserActionsSensors/>}/>
        <Route path="/exercise/optimistic-ui-rollback" element={<OptimisticUiRollback/>}/>
        <Route path="/exercise/realtime-visualization-sampling" element={<RealtimeVisualizationSampling/>}/>
        <Route path="/exercise/persistence-and-replay" element={<PersistenceAndReplay/>}/>
        <Route path="/exercise/testing-streams" element={<TestingStreams/>}/>
        <Route path="/exercise/complex-analytics-pipeline" element={<ComplexAnalyticsPipeline/>}/>
    </>