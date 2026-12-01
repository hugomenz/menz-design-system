# Dr. Unslopovich's diagnosis — voice and image states

Verdict: The image loader gave almost no visible feedback, and the voice equalizer looked the same before and after the user spoke.

Stack: Angular 21 component library, Studio and Storybook on the web.

Reviewed: Public Spanish demo in the browser; draft documentation PR #3 source before changes; revised Spanish component pages at desktop and 375 CSS px, dark and light, in the local browser. Tasks: recognize a pending image, distinguish voice listening from processing, and recover from an error. The unpublished PR #3 baseline was not separately rendered before editing.

Before score (PR #3 source estimates marked `~`): **17/24, Outpatient** — Task path 3 · Truth 4 · Native fit ~3 · States ~2 · Access ~3 · Specificity 2. Image generation was a static icon; voice was a static bar pattern in that branch. The published site had only a subtle image-background shift during a 900 ms simulated wait.

Noticeable:

- `projects/ai-ui/src/lib/image-result.ts`: The generating state did not give a discernible sense of ongoing work. Add a contained, state-bound render study while preserving text status and the reserved result frame.
- `projects/ai-ui/src/lib/voice-panel.ts`: Static bars did not distinguish listening and processing. Use an organic listening form and a separate processing ring, without claiming to measure microphone amplitude.
- `projects/studio/src/app/demo.ts`: The image state lasted only 900 ms and processing only 650 ms in the simulated demo. Give visitors enough time to see the state before the local sample completes.

Worth keeping: Typed `state` inputs, translated status text, native buttons, error/retry states, fixed image aspect ratio, explicit mock boundaries, and the existing user controls and routes.

Treatment: Image generation now assembles an abstract image marker with staggered shapes and a scan; listening morphs and ripples, while processing rotates a dashed ring. Both use the existing semantic accent, remain decorative for assistive technology, and stop animating under `prefers-reduced-motion`. The sample caption now explicitly says no image model is connected. No dependency or public API was added.

After score: **20/24, Outpatient** — Task path 3 · Truth 4 · Native fit 3 · States 4 · Access 3 · Specificity 3. The controls stayed in place; the two active states now have different visual signatures. This is a focused first pass, not a finished motion language for the whole library.

Verification: `npm run build`, 23 package tests, Studio's browser test including reduced-motion assertions, Storybook typecheck and formatting passed locally. Browser inspection covered image generating and voice listening/processing at desktop, 375 CSS px and both light/dark themes. The source detector's only hit was the pre-existing `activity.ts:57` generic error text outside this scope. Storybook build/CI status is recorded separately in the PR.

Self-check: Existing controls and URLs stayed put. No containers or new colors were added outside the two visual states. Color is supplementary to status text. The new motif is still a generic loading illustration, but it is tied to the image and voice contracts rather than a decorative page-wide effect. No fresh-context reviewer was available in this turn.

Not checked: 200% browser zoom, screen-reader narration, actual microphone or image-provider integration, and field performance. **Performance not profiled.** The visual uses CSS transforms, opacity and one small border-radius morph; that is an implementation observation, not a speed claim.
