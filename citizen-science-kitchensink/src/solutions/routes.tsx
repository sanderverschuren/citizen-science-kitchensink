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

export const solutionRoutes = () =>
    <>
        <Route path="/solution/basic-interval" element={<BasicInterval/>}/>
        <Route path="/solution/simple-map" element={<SimpleMap/>}/>
        <Route path="/solution/simple-filter" element={<SimpleFilter/>}/>
        <Route path="/solution/simulated-sensor-ticks" element={<SimulatedSensorTicks/>}/>
        <Route path="/solution/transform-and-filter" element={<TransformAndFilter/>}/>
        <Route path="/solution/multi-sensor-merge" element={<MultiSensorMerge/>}/>
        <Route path="/solution/debounced-search-lookup" element={<DebouncedSearchLookup/>}/>
        <Route path="/solution/debounced-search-deduplication" element={<DebouncedSearchDeduplication/>}/>
        <Route path="/solution/switchmap-latest-only" element={<SwitchMapLatestOnly/>}/>
        <Route path="/solution/windowed-aggregation" element={<WindowedAggregation/>}/>
        <Route path="/solution/throttle-sample-ui" element={<ThrottleSampleUi/>}/>
        <Route path="/solution/error-handling-fallback" element={<ErrorHandlingFallback/>}/>
        <Route path="/solution/stateful-scan-baseline" element={<StatefulScanBaseline/>}/>
        <Route path="/solution/multicasting-shared-feed" element={<MulticastingSharedFeed/>}/>
        <Route path="/solution/groupby-per-station" element={<GroupByPerStation/>}/>
        <Route path="/solution/pattern-detection" element={<PatternDetection/>}/>
        <Route path="/solution/rate-limiting-backpressure" element={<RateLimitingBackpressure/>}/>
        <Route path="/solution/combining-user-actions-sensors" element={<CombiningUserActionsSensors/>}/>
        <Route path="/solution/optimistic-ui-rollback" element={<OptimisticUiRollback/>}/>
        <Route path="/solution/realtime-visualization-sampling" element={<RealtimeVisualizationSampling/>}/>
        <Route path="/solution/persistence-and-replay" element={<PersistenceAndReplay/>}/>
        <Route path="/solution/testing-streams" element={<TestingStreams/>}/>
        <Route path="/solution/complex-analytics-pipeline" element={<ComplexAnalyticsPipeline/>}/>
    </>