# Citizen Science: Real-time Environmental Monitoring

## Intro

You are a professional RXJS developer (in the making). You goal is to help build a citizen-science environmental monitoring dashboard that processes simulated sensor and user-submitted data: acoustic noise, water temperature, turbidity, plankton counts from image classifiers, and mobile citizen reports.

Back-end endpoints (provided) return realistic but fabricated data. Exercises progress from basics to advanced streams, all tied to this single domain.

## Prerequisites

- You are feeling it
- You already have the backend running

## Exercise overview

The exercises are somewhat ordered from simple to complex. Start with simple, and let your own curiosity guide you when progressing.

## Starter hints

 - Simulate feeds with interval + map; add randomness with Math.random and seeded PRNG for reproducibility.
 - Use Subjects for manual citizen inputs and websockets for simulated sensor feeds.
 - Use shareReplay({ bufferSize: 1, refCount: true }) or publish + refCount for multicasting.
 - Exponential backoff: retryWhen(src => src.pipe(scan((i)=>i+1,0), mergeMap(i=>timer(2**i * 1000)))).
 - For per-station group processing use groupBy + mergeMap(group => group.pipe(...)).
 - Use TestScheduler.run for deterministic marble tests.


## Expecto observablionum!

Start the frontend. You browser should open on (http://localhost:3001)[localhost:3001]

   cd citizen-science-kitchensink
   npm i
   npm run dev
