# RxJS: Reactive Extensions for JavaScript

---

## The Problem: Async Complexity

- Multiple async events happening simultaneously
- Callback hell and promise chains
- Managing event listeners and cleanup
- Coordinating multiple data sources
- Race conditions and timing issues

---

## Real-World Scenarios

- Autocomplete search with debouncing
- Real-time data feeds and WebSockets
- Form validation with multiple fields
- Drag and drop interactions
- API calls with retry logic
- Polling and periodic updates

---

## What is RxJS?

- Library for reactive programming using Observables
- Handles async and event-based programs
- Composable through operators
- Declarative approach to data streams
- Push-based instead of pull-based

---

## How It Works: Observables

- Stream of values over time
- Can emit zero or more values
- Completes or errors eventually
- Lazy - only executes when subscribed
- Unsubscribe to clean up resources

---

## Solving Common Problems

- **Debouncing**: Wait for user to stop typing
- **Throttling**: Limit rate of events
- **Cancellation**: Cancel previous requests
- **Retry**: Automatically retry failed operations
- **Combining**: Merge multiple streams
- **Transformation**: Map, filter, reduce streams

---

## Operators: Your Toolkit

- **Creation**: `of`, `from`, `interval`, `fromEvent`
- **Transformation**: `map`, `mergeMap`, `switchMap`
- **Filtering**: `filter`, `debounceTime`, `distinctUntilChanged`
- **Combination**: `merge`, `concat`, `combineLatest`, `forkJoin`
- **Error Handling**: `catchError`, `retry`, `retryWhen`
- **Utility**: `tap`, `delay`, `timeout`

---

## Live Examples

```javascript
// Autocomplete search
searchInput$.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(term => searchAPI(term))
).subscribe(results => display(results));

// Retry failed API calls
fetchData().pipe(
  retry(3),
  catchError(err => of([]))
).subscribe(data => process(data));
```

---

## Testing RxJS Code

- Use `TestScheduler` for marble testing
- Control virtual time
- Test async code synchronously
- Verify emissions, timing, and errors
- Mock observables easily

```javascript
testScheduler.run(({ cold, expectObservable }) => {
  const source$ = cold('--a--b--c|');
  const expected =     '--a--b--c|';
  expectObservable(source$).toBe(expected);
});
```

---

## When to Use RxJS

**Good fit:**
- Complex async workflows
- Multiple event sources
- Real-time data streams
- Need for cancellation

**Overkill:**
- Simple one-time API calls
- Basic event handlers
- Small projects with minimal async

---

## Getting Started

- Install: `npm install rxjs`
- Import what you need: `import { Observable } from 'rxjs'`
- Learn core operators first
- Practice with small examples
- Use operator decision tree

---

## Resources

- [Official docs: rxjs.dev](https://rxjs.dev)
- [Operator decision tree](https://rxjs.dev/operator-decision-tree)
- [RxJS Marbles visualizer](https://rxmarbles.com)
- [Learn RxJS website](https://www.learnrxjs.io)
- [Community Discord and forums](https://discord.gg/rxjs)
