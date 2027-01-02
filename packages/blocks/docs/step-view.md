# Step view

Source: https://omniaui.eu/ui/blocks/step-view (version 0.19.11)

One step of a route, a tour or a course as the visitor sees it: a picture, the title and place, the text, what to do here, the content blocks the writer added (tip, note, link, countdown) and a question. The blocks are free components (collapsible, alert, button, radio cards); the block puts them in one calm reading column. Install with `npx omniaui add step-view`. [All blocks](./blocks.md).

## Examples

Plain HTML and CSS. Your app runs the countdown and sends the answer.

### Step view

Open the tip, pick an answer (the answers are radio cards, also with the arrow keys) and look at the countdown bar under the time. The column stops at 40rem, so on a wide screen it reads like a phone or tablet screen.

#### Step view

HTML:

```html
<article class="oc-block-step-view" aria-labelledby="oc-stepview-title">
  <div class="oc-block-step-view-top">
    <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button"><iconify-icon icon="mdi:arrow-left" aria-hidden="true"></iconify-icon> All steps</button>
    <span class="oc-badge oc-badge--outline">12 m away</span>
  </div>
  <figure class="oc-block-step-view-picture">
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Town hall seen from the square"><rect width="320" height="180" class="oc-block-art-sky"/><circle cx="262" cy="42" r="18" class="oc-block-art-sun"/><rect x="92" y="62" width="136" height="96" class="oc-block-art-wall"/><path d="M84 66 160 24l76 42z" class="oc-block-art-roof"/><rect x="150" y="34" width="20" height="30" class="oc-block-art-roof"/><rect x="110" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="151" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="192" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="146" y="120" width="28" height="38" class="oc-block-art-roof"/><rect y="158" width="320" height="22" class="oc-block-art-land"/></svg>
    <figcaption class="oc-block-step-view-badges"><span class="oc-badge oc-badge--info">Step 3</span><span class="oc-badge oc-badge--outline">20 points</span></figcaption>
  </figure>
  <h2 class="oc-block-step-view-title" id="oc-stepview-title">Town hall</h2>
  <p class="oc-block-step-view-place"><iconify-icon icon="mdi:map-marker-outline" aria-hidden="true"></iconify-icon> Market street 1</p>
  <div class="oc-block-step-view-text"><p>The town hall stands on the north side of the square. Look at the stone above the main door.</p></div>
  <p class="oc-block-step-view-task"><iconify-icon icon="mdi:target" aria-hidden="true"></iconify-icon> Find the year carved above the door.</p>
  <div class="oc-block-step-view-blocks">
    <details class="oc-collapsible oc-collapsible--dense">
      <summary><span class="oc-collapsible-title">Tip</span></summary>
      <div class="oc-collapsible-content">The year is written in Roman numerals.</div>
    </details>
    <div class="oc-alert oc-alert--warning" role="note"><p class="oc-alert-description">Mind the traffic when you cross to the door.</p></div>
    <a class="oc-btn oc-btn--outline" href="https://example.com/town-hall" target="_blank" rel="noopener noreferrer">More about the town hall <iconify-icon icon="mdi:open-in-new" aria-hidden="true"></iconify-icon></a>
    <div class="oc-block-step-view-countdown" role="timer" aria-label="Time left" style="--oc-step-view-left: 62%"><span class="oc-block-step-view-countdown-label">Time left</span><b class="oc-block-step-view-countdown-time">0:56</b></div>
  </div>
  <div class="oc-block-step-view-question">
    <span class="oc-block-step-view-kicker">Question · 20 points</span>
    <p class="oc-block-step-view-ask" id="oc-stepview-ask">In which year was the town hall built?</p>
    <fieldset class="oc-block-step-view-answers" aria-labelledby="oc-stepview-ask">
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer" value="a"><span>1890</span></label>
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer" value="b"><span>1910</span></label>
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer" value="c"><span>1930</span></label>
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer" value="d"><span>1950</span></label>
    </fieldset>
    <button class="oc-btn oc-btn--lg oc-block-step-view-send" type="button">Send answer</button>
    <p class="oc-block-step-view-hint">One try: your first answer counts.</p>
  </div>
</article>
```

React:

```tsx
import { Alert, BlockStepView, ButtonLink, Collapsible, StepViewCountdown } from "@birdycom/omniaui-react";

<BlockStepView
  back={<Button variant="ghost" size="sm" onClick={back}>All steps</Button>}
  distance={<Badge variant="outline">12 m away</Badge>}
  picture={<img src={step.photo} alt="Town hall seen from the square" />}
  badges={<><Badge variant="info">Step 3</Badge><Badge variant="outline">20 points</Badge></>}
  title="Town hall"
  place="Market street 1"
  task="Find the year carved above the door."
  blocks={<>
    <Collapsible dense title="Tip">The year is written in Roman numerals.</Collapsible>
    <Alert variant="warning">Mind the traffic when you cross to the door.</Alert>
    <ButtonLink variant="outline" href="https://example.com/town-hall" target="_blank">More about the town hall</ButtonLink>
    <StepViewCountdown label="Time left" time="0:56" left={62} />
  </>}
  question={{ kicker: "Question · 20 points", text: "In which year was the town hall built?", options: ["1890", "1910", "1930", "1950"],
    value: answer, onValueChange: setAnswer, onSend: send, hint: "One try: your first answer counts." }}
>
  <p>The town hall stands on the north side of the square.</p>
</BlockStepView>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcBlockStepView } from '@birdycom/omniaui-vue'

const answer = ref<number>()
const time = ref('0:56')
const left = ref(62)
const emit = defineEmits<{ send: [answer: number | undefined] }>()
</script>

<template>
  <OcBlockStepView v-model:answer="answer" title="Town hall" place="Market street 1" task="Find the year carved above the door." :number="3"
    :question="{ kicker: 'Question · 20 points', text: 'In which year was the town hall built?', options: ['1890', '1910', '1930', '1950'] }"
    @send="emit('send', answer)">
    <template #badges><span class="oc-badge oc-badge--info">Step 3</span></template>
    <p>The town hall stands on the north side of the square.</p>
    <template #blocks>
      <div class="oc-alert oc-alert--warning" role="note"><p class="oc-alert-description">Mind the traffic.</p></div>
      <div class="oc-block-step-view-countdown" role="timer" :style="{ '--oc-step-view-left': left + '%' }"><span class="oc-block-step-view-countdown-label">Time left</span><b class="oc-block-step-view-countdown-time">{{ time }}</b></div>
    </template>
  </OcBlockStepView>
</template>
```

Blade:

```blade
{{-- $step: your step model (title, text and content blocks); every other part is passed as a prop or slot --}}
<x-oc::block.step-view place="Market street 1" task="Find the year carved above the door."
  :question="[
    'kicker' => 'Question · 20 points',
    'text' => 'In which year was the town hall built?',
    'options' => ['1890', '1910', '1930', '1950'],
    'hint' => 'One try: your first answer counts.',
  ]">
  <x-slot:back><x-oc::button variant="ghost" size="sm" href="/route"><x-oc::webicon name="mdi:arrow-left" /> All steps</x-oc::button></x-slot:back>
  <x-slot:distance><x-oc::badge variant="outline">12 m away</x-oc::badge></x-slot:distance>
  <x-slot:picture><svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Town hall seen from the square"><rect width="320" height="180" class="oc-block-art-sky"/><circle cx="262" cy="42" r="18" class="oc-block-art-sun"/><rect x="92" y="62" width="136" height="96" class="oc-block-art-wall"/><path d="M84 66 160 24l76 42z" class="oc-block-art-roof"/><rect x="150" y="34" width="20" height="30" class="oc-block-art-roof"/><rect x="110" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="151" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="192" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="146" y="120" width="28" height="38" class="oc-block-art-roof"/><rect y="158" width="320" height="22" class="oc-block-art-land"/></svg></x-slot:picture>
  <x-slot:badges><x-oc::badge variant="info">Step 3</x-oc::badge><x-oc::badge variant="outline">20 points</x-oc::badge></x-slot:badges>
  <x-slot:title>{{ $step->name }}</x-slot:title>
  <p>{{ $step->text }}</p>
  <x-slot:blocks>
    @foreach ($step->blocks as $block)
      @include('steps.blocks.'.$block->type, ['block' => $block])
    @endforeach
  </x-slot:blocks>
</x-oc::block.step-view>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StepScreen extends Component
{
    public string $title = 'Town hall';

    /** @var list<string> */
    public array $options = ['1890', '1910', '1930', '1950'];

    public int $correct = 1;

    public ?int $picked = null;

    public bool $answered = false;

    public function send(): void
    {
        if ($this->picked !== null && ! $this->answered) {
            $this->answered = true;
        }
    }

    public function render()
    {
        return view('livewire.step-screen');
    }
}

{{-- resources/views/livewire/step-screen.blade.php --}}
<div>
    <x-oc::block.step-view place="Market street 1" task="Find the year carved above the door.">
        <x-slot:back><x-oc::button variant="ghost" size="sm" href="/route" wire:navigate><x-oc::webicon name="mdi:arrow-left" /> All steps</x-oc::button></x-slot:back>
        <x-slot:distance><x-oc::badge variant="outline">12 m away</x-oc::badge></x-slot:distance>
        <x-slot:picture><svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Town hall seen from the square"><rect width="320" height="180" class="oc-block-art-sky"/><circle cx="262" cy="42" r="18" class="oc-block-art-sun"/><rect x="92" y="62" width="136" height="96" class="oc-block-art-wall"/><path d="M84 66 160 24l76 42z" class="oc-block-art-roof"/><rect x="150" y="34" width="20" height="30" class="oc-block-art-roof"/><rect x="110" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="151" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="192" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="146" y="120" width="28" height="38" class="oc-block-art-roof"/><rect y="158" width="320" height="22" class="oc-block-art-land"/></svg></x-slot:picture>
        <x-slot:badges><x-oc::badge variant="info">Step 3</x-oc::badge><x-oc::badge variant="outline">20 points</x-oc::badge></x-slot:badges>
        <x-slot:title>{{ $title }}</x-slot:title>
        <p>The town hall stands on the north side of the square. Look at the stone above the main door.</p>
        <x-slot:blocks>
            <x-oc::collapsible dense title="Tip">The year is written in Roman numerals.</x-oc::collapsible>
            <x-oc::alert variant="warning" role="note">Mind the traffic when you cross to the door.</x-oc::alert>
            <x-oc::button variant="outline" href="https://example.com/town-hall" target="_blank" rel="noopener noreferrer">More about the town hall <x-oc::webicon name="mdi:open-in-new" /></x-oc::button>
            <div class="oc-block-step-view-countdown" role="timer" aria-label="Time left" style="--oc-step-view-left: 62%"><span class="oc-block-step-view-countdown-label">Time left</span><b class="oc-block-step-view-countdown-time">0:56</b></div>
        </x-slot:blocks>
        <x-slot:question>
            <span class="oc-block-step-view-kicker">Question · 20 points</span>
            <p class="oc-block-step-view-ask" id="step-ask">In which year was the town hall built?</p>
            <fieldset class="oc-block-step-view-answers" aria-labelledby="step-ask">
                @foreach ($options as $i => $option)
                    <label class="oc-radio-item oc-radio-item--card" wire:key="option-{{ $i }}" @if ($answered && $i === $correct) data-result="correct" @elseif ($answered && $i === $picked) data-result="wrong" @endif>
                        <input class="oc-radio" type="radio" name="answer" value="{{ $i }}" wire:model="picked" @disabled($answered)><span>{{ $option }}</span>
                    </label>
                @endforeach
            </fieldset>
            @if ($answered)
                <x-oc::alert :variant="$picked === $correct ? 'success' : 'danger'" :icon="$picked === $correct ? 'mdi:check-circle-outline' : 'mdi:close-circle-outline'"
                    :title="$picked === $correct ? 'Right: it was '.$options[$correct] : 'Not quite: it was '.$options[$correct]">
                    {{ $picked === $correct ? '20 points' : '0 points' }} for this step.
                </x-oc::alert>
            @else
                <x-oc::button size="lg" class="oc-block-step-view-send" wire:click="send" :disabled="$picked === null">Send answer</x-oc::button>
                <p class="oc-block-step-view-hint">One try: your first answer counts.</p>
            @endif
        </x-slot:question>
    </x-oc::block.step-view>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:arrow-left mdi:map-marker-outline mdi:open-in-new mdi:target --out icons.blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-block-step-view" aria-labelledby="oc-stepview-title">
      <div class="oc-block-step-view-top">
        <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button">${my_app.icons.webicon("mdi:arrow-left")} All steps</button>
        <span class="oc-badge oc-badge--outline">12 m away</span>
      </div>
      <figure class="oc-block-step-view-picture">
        <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Town hall seen from the square"><rect width="320" height="180" class="oc-block-art-sky"/><circle cx="262" cy="42" r="18" class="oc-block-art-sun"/><rect x="92" y="62" width="136" height="96" class="oc-block-art-wall"/><path d="M84 66 160 24l76 42z" class="oc-block-art-roof"/><rect x="150" y="34" width="20" height="30" class="oc-block-art-roof"/><rect x="110" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="151" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="192" y="84" width="18" height="24" class="oc-block-art-sky"/><rect x="146" y="120" width="28" height="38" class="oc-block-art-roof"/><rect y="158" width="320" height="22" class="oc-block-art-land"/></svg>
        <figcaption class="oc-block-step-view-badges"><span class="oc-badge oc-badge--info">Step 3</span><span class="oc-badge oc-badge--outline">20 points</span></figcaption>
      </figure>
      <h2 class="oc-block-step-view-title" id="oc-stepview-title">Town hall</h2>
      <p class="oc-block-step-view-place">${my_app.icons.webicon("mdi:map-marker-outline")} Market street 1</p>
      <div class="oc-block-step-view-text"><p>The town hall stands on the north side of the square. Look at the stone above the main door.</p></div>
      <p class="oc-block-step-view-task">${my_app.icons.webicon("mdi:target")} Find the year carved above the door.</p>
      <div class="oc-block-step-view-blocks">
        <details class="oc-collapsible oc-collapsible--dense">
          <summary><span class="oc-collapsible-title">Tip</span></summary>
          <div class="oc-collapsible-content">The year is written in Roman numerals.</div>
        </details>
        <div class="oc-alert oc-alert--warning" role="note"><p class="oc-alert-description">Mind the traffic when you cross to the door.</p></div>
        <a class="oc-btn oc-btn--outline" href="https://example.com/town-hall" target="_blank" rel="noopener noreferrer">More about the town hall ${my_app.icons.webicon("mdi:open-in-new")}</a>
        <div class="oc-block-step-view-countdown" role="timer" aria-label="Time left" style="--oc-step-view-left: 62%"><span class="oc-block-step-view-countdown-label">Time left</span><b class="oc-block-step-view-countdown-time">0:56</b></div>
      </div>
      <div class="oc-block-step-view-question">
        <span class="oc-block-step-view-kicker">Question · 20 points</span>
        <p class="oc-block-step-view-ask" id="oc-stepview-ask">In which year was the town hall built?</p>
        <fieldset class="oc-block-step-view-answers" aria-labelledby="oc-stepview-ask">
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer" value="a"><span>1890</span></label>
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer" value="b"><span>1910</span></label>
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer" value="c"><span>1930</span></label>
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer" value="d"><span>1950</span></label>
        </fieldset>
        <button class="oc-btn oc-btn--lg oc-block-step-view-send" type="button">Send answer</button>
        <p class="oc-block-step-view-hint">One try: your first answer counts.</p>
      </div>
    </article>
    """
}
```

### No picture, little time left

Without a photo, `.oc-block-step-view-picture--empty` with `data-number="3"` shows the step number on a flat surface. The countdown has `--low`: the time turns orange and the bar is almost gone (`--done` is for the end). An answer is already picked.

#### No picture, little time left

HTML:

```html
<article class="oc-block-step-view" aria-labelledby="oc-stepview-title-empty">
  <div class="oc-block-step-view-top">
    <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button"><iconify-icon icon="mdi:arrow-left" aria-hidden="true"></iconify-icon> All steps</button>
    <span class="oc-badge oc-badge--outline">12 m away</span>
  </div>
  <figure class="oc-block-step-view-picture oc-block-step-view-picture--empty" data-number="3">
    <figcaption class="oc-block-step-view-badges"><span class="oc-badge oc-badge--info">Step 3</span><span class="oc-badge oc-badge--outline">20 points</span></figcaption>
  </figure>
  <h2 class="oc-block-step-view-title" id="oc-stepview-title-empty">Town hall</h2>
  <p class="oc-block-step-view-place"><iconify-icon icon="mdi:map-marker-outline" aria-hidden="true"></iconify-icon> Market street 1</p>
  <div class="oc-block-step-view-text"><p>The town hall stands on the north side of the square. Look at the stone above the main door.</p></div>
  <p class="oc-block-step-view-task"><iconify-icon icon="mdi:target" aria-hidden="true"></iconify-icon> Find the year carved above the door.</p>
  <div class="oc-block-step-view-blocks">
    <details class="oc-collapsible oc-collapsible--dense">
      <summary><span class="oc-collapsible-title">Tip</span></summary>
      <div class="oc-collapsible-content">The year is written in Roman numerals.</div>
    </details>
    <div class="oc-alert oc-alert--warning" role="note"><p class="oc-alert-description">Mind the traffic when you cross to the door.</p></div>
    <a class="oc-btn oc-btn--outline" href="https://example.com/town-hall" target="_blank" rel="noopener noreferrer">More about the town hall <iconify-icon icon="mdi:open-in-new" aria-hidden="true"></iconify-icon></a>
    <div class="oc-block-step-view-countdown oc-block-step-view-countdown--low" role="timer" aria-label="Time left" style="--oc-step-view-left: 9%"><span class="oc-block-step-view-countdown-label">Time left</span><b class="oc-block-step-view-countdown-time">0:08</b></div>
  </div>
  <div class="oc-block-step-view-question">
    <span class="oc-block-step-view-kicker">Question · 20 points</span>
    <p class="oc-block-step-view-ask" id="oc-stepview-ask-empty">In which year was the town hall built?</p>
    <fieldset class="oc-block-step-view-answers" aria-labelledby="oc-stepview-ask-empty">
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer-empty" value="a"><span>1890</span></label>
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer-empty" value="b" checked><span>1910</span></label>
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer-empty" value="c"><span>1930</span></label>
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer-empty" value="d"><span>1950</span></label>
    </fieldset>
    <button class="oc-btn oc-btn--lg oc-block-step-view-send" type="button">Send answer</button>
    <p class="oc-block-step-view-hint">One try: your first answer counts.</p>
  </div>
</article>
```

React:

```tsx
const [answer, setAnswer] = useState<number | undefined>(1);

{/* No picture: leave picture out and pass number; the countdown turns red with tone="low" */}
<BlockStepView
  back={<Button variant="ghost" size="sm" onClick={back}><Webicon name="mdi:arrow-left" /> All steps</Button>}
  distance={<Badge variant="outline">12 m away</Badge>}
  number={3}
  badges={<><Badge variant="info">Step 3</Badge><Badge variant="outline">20 points</Badge></>}
  title="Town hall"
  place="Market street 1"
  task="Find the year carved above the door."
  blocks={<>
    <Collapsible dense title="Tip">The year is written in Roman numerals.</Collapsible>
    <Alert variant="warning" role="note">Mind the traffic when you cross to the door.</Alert>
    <ButtonLink variant="outline" href="https://example.com/town-hall" target="_blank" rel="noopener noreferrer">More about the town hall <Webicon name="mdi:open-in-new" /></ButtonLink>
    <StepViewCountdown label="Time left" time="0:08" left={9} tone="low" />
  </>}
  question={{ kicker: "Question · 20 points", text: "In which year was the town hall built?", options: ["1890", "1910", "1930", "1950"],
    value: answer, onValueChange: setAnswer, onSend: () => send(answer), hint: "One try: your first answer counts." }}
>
  <p>The town hall stands on the north side of the square. Look at the stone above the main door.</p>
</BlockStepView>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcAlert, OcBadge, OcBlockStepView, OcButton, OcCollapsible, OcWebicon } from '@birdycom/omniaui-vue'

const answer = ref<number>(1)
const emit = defineEmits<{ back: []; send: [answer: number] }>()
</script>

<template>
  <!-- No picture: leave the picture slot empty and pass number -->
  <OcBlockStepView v-model:answer="answer" :number="3" title="Town hall" place="Market street 1" task="Find the year carved above the door."
    :question="{ kicker: 'Question · 20 points', text: 'In which year was the town hall built?', options: ['1890', '1910', '1930', '1950'], hint: 'One try: your first answer counts.' }"
    @send="emit('send', answer)">
    <template #back><OcButton variant="ghost" size="sm" @click="emit('back')"><OcWebicon name="mdi:arrow-left" /> All steps</OcButton></template>
    <template #distance><OcBadge variant="outline">12 m away</OcBadge></template>
    <template #badges><OcBadge variant="info">Step 3</OcBadge><OcBadge variant="outline">20 points</OcBadge></template>
    <p>The town hall stands on the north side of the square. Look at the stone above the main door.</p>
    <template #blocks>
      <OcCollapsible dense title="Tip">The year is written in Roman numerals.</OcCollapsible>
      <OcAlert variant="warning" role="note">Mind the traffic when you cross to the door.</OcAlert>
      <OcButton variant="outline" href="https://example.com/town-hall" target="_blank" rel="noopener noreferrer">More about the town hall <OcWebicon name="mdi:open-in-new" /></OcButton>
      <div class="oc-block-step-view-countdown oc-block-step-view-countdown--low" role="timer" aria-label="Time left" style="--oc-step-view-left: 9%"><span class="oc-block-step-view-countdown-label">Time left</span><b class="oc-block-step-view-countdown-time">0:08</b></div>
    </template>
  </OcBlockStepView>
</template>
```

Blade:

```blade
{{-- No picture: leave picture out and pass number; the slots win over the props --}}
<form method="POST" action="/route/steps/3/answer">
    @csrf
    <x-oc::block.step-view title="Town hall" :number="3" place="Market street 1" task="Find the year carved above the door." title-id="step-title"
        :question="[
            'kicker' => 'Question · 20 points',
            'text' => 'In which year was the town hall built?',
            'options' => ['1890', '1910', '1930', '1950'],
            'name' => 'answer',
            'value' => (int) old('answer', 1),
            'hint' => 'One try: your first answer counts.',
            'sendAttributes' => ['type' => 'submit'],
        ]">
        <x-slot:back><x-oc::button variant="ghost" size="sm" href="/route"><x-oc::webicon name="mdi:arrow-left" /> All steps</x-oc::button></x-slot:back>
        <x-slot:distance><x-oc::badge variant="outline">12 m away</x-oc::badge></x-slot:distance>
        <x-slot:badges><x-oc::badge variant="info">Step 3</x-oc::badge><x-oc::badge variant="outline">20 points</x-oc::badge></x-slot:badges>
        <x-slot:blocks>
            <x-oc::collapsible dense title="Tip">The year is written in Roman numerals.</x-oc::collapsible>
            <x-oc::alert variant="warning" role="note">Mind the traffic when you cross to the door.</x-oc::alert>
            <x-oc::button variant="outline" href="https://example.com/town-hall" target="_blank" rel="noopener noreferrer">More about the town hall <x-oc::webicon name="mdi:open-in-new" /></x-oc::button>
            <div class="oc-block-step-view-countdown oc-block-step-view-countdown--low" role="timer" aria-label="Time left" style="--oc-step-view-left: 9%"><span class="oc-block-step-view-countdown-label">Time left</span><b class="oc-block-step-view-countdown-time">0:08</b></div>
        </x-slot:blocks>
        <p>The town hall stands on the north side of the square. Look at the stone above the main door.</p>
    </x-oc::block.step-view>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\HtmlString;
use Livewire\Component;

class StepNoPicture extends Component
{
    public int $number = 3;

    public int $secondsLeft = 8;

    /** @var list<string> */
    public array $options = ['1890', '1910', '1930', '1950'];

    public int $correct = 1;

    public ?int $picked = 1;

    public bool $answered = false;

    public function send(): void
    {
        if ($this->picked !== null && ! $this->answered) {
            $this->answered = true;
        }
    }

    /** The question prop of the block: wire:model on every answer, wire:click on send; after sending the result and the feedback. */
    public function question(): array
    {
        $right = $this->picked === $this->correct;

        return [
            'kicker' => 'Question · 20 points',
            'text' => 'In which year was the town hall built?',
            'options' => $this->options,
            'name' => 'answer',
            'value' => $this->picked,
            'hint' => $this->answered ? null : 'One try: your first answer counts.',
            'result' => $this->answered ? ['picked' => $this->picked, 'correct' => $this->correct] : null,
            'feedback' => new HtmlString(Blade::render('<x-oc::alert :variant="$variant" :title="$title">{{ $points }} points for this step.</x-oc::alert>', [
                'variant' => $right ? 'success' : 'danger',
                'title' => ($right ? 'Right: it was ' : 'Not quite: it was ').$this->options[$this->correct],
                'points' => $right ? 20 : 0,
            ])),
            'inputAttributes' => ['wire:model' => 'picked'],
            'sendAttributes' => ['wire:click' => 'send'],
        ];
    }

    public function render()
    {
        return view('livewire.step-no-picture');
    }
}

{{-- resources/views/livewire/step-no-picture.blade.php --}}
<div>
    <x-oc::block.step-view title="Town hall" :number="$number" place="Market street 1" task="Find the year carved above the door." title-id="step-title" :question="$this->question()">
        <x-slot:back><x-oc::button variant="ghost" size="sm" href="/route" wire:navigate><x-oc::webicon name="mdi:arrow-left" /> All steps</x-oc::button></x-slot:back>
        <x-slot:distance><x-oc::badge variant="outline">12 m away</x-oc::badge></x-slot:distance>
        <x-slot:badges><x-oc::badge variant="info">Step {{ $number }}</x-oc::badge><x-oc::badge variant="outline">20 points</x-oc::badge></x-slot:badges>
        <x-slot:blocks>
            <x-oc::collapsible dense title="Tip">The year is written in Roman numerals.</x-oc::collapsible>
            <x-oc::alert variant="warning" role="note">Mind the traffic when you cross to the door.</x-oc::alert>
            <x-oc::button variant="outline" href="https://example.com/town-hall" target="_blank" rel="noopener noreferrer">More about the town hall <x-oc::webicon name="mdi:open-in-new" /></x-oc::button>
            <div class="oc-block-step-view-countdown oc-block-step-view-countdown--low" role="timer" aria-label="Time left" style="--oc-step-view-left: 9%"><span class="oc-block-step-view-countdown-label">Time left</span><b class="oc-block-step-view-countdown-time">0:{{ sprintf('%02d', $secondsLeft) }}</b></div>
        </x-slot:blocks>
        <p>The town hall stands on the north side of the square. Look at the stone above the main door.</p>
    </x-oc::block.step-view>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:arrow-left mdi:map-marker-outline mdi:open-in-new mdi:target --out icons.blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-block-step-view" aria-labelledby="oc-stepview-title-empty">
      <div class="oc-block-step-view-top">
        <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button">${my_app.icons.webicon("mdi:arrow-left")} All steps</button>
        <span class="oc-badge oc-badge--outline">12 m away</span>
      </div>
      <figure class="oc-block-step-view-picture oc-block-step-view-picture--empty" data-number="3">
        <figcaption class="oc-block-step-view-badges"><span class="oc-badge oc-badge--info">Step 3</span><span class="oc-badge oc-badge--outline">20 points</span></figcaption>
      </figure>
      <h2 class="oc-block-step-view-title" id="oc-stepview-title-empty">Town hall</h2>
      <p class="oc-block-step-view-place">${my_app.icons.webicon("mdi:map-marker-outline")} Market street 1</p>
      <div class="oc-block-step-view-text"><p>The town hall stands on the north side of the square. Look at the stone above the main door.</p></div>
      <p class="oc-block-step-view-task">${my_app.icons.webicon("mdi:target")} Find the year carved above the door.</p>
      <div class="oc-block-step-view-blocks">
        <details class="oc-collapsible oc-collapsible--dense">
          <summary><span class="oc-collapsible-title">Tip</span></summary>
          <div class="oc-collapsible-content">The year is written in Roman numerals.</div>
        </details>
        <div class="oc-alert oc-alert--warning" role="note"><p class="oc-alert-description">Mind the traffic when you cross to the door.</p></div>
        <a class="oc-btn oc-btn--outline" href="https://example.com/town-hall" target="_blank" rel="noopener noreferrer">More about the town hall ${my_app.icons.webicon("mdi:open-in-new")}</a>
        <div class="oc-block-step-view-countdown oc-block-step-view-countdown--low" role="timer" aria-label="Time left" style="--oc-step-view-left: 9%"><span class="oc-block-step-view-countdown-label">Time left</span><b class="oc-block-step-view-countdown-time">0:08</b></div>
      </div>
      <div class="oc-block-step-view-question">
        <span class="oc-block-step-view-kicker">Question · 20 points</span>
        <p class="oc-block-step-view-ask" id="oc-stepview-ask-empty">In which year was the town hall built?</p>
        <fieldset class="oc-block-step-view-answers" aria-labelledby="oc-stepview-ask-empty">
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer-empty" value="a"><span>1890</span></label>
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer-empty" value="b" checked><span>1910</span></label>
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer-empty" value="c"><span>1930</span></label>
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-answer-empty" value="d"><span>1950</span></label>
        </fieldset>
        <button class="oc-btn oc-btn--lg oc-block-step-view-send" type="button">Send answer</button>
        <p class="oc-block-step-view-hint">One try: your first answer counts.</p>
      </div>
    </article>
    """
}
```

### After the answer: right and wrong

Once the answer is checked, `data-result="correct"` or `"wrong"` on an answer card gives it a green or red edge and a mark; the other cards fade and the radios lock. The result itself is an [alert with an icon](https://omniaui.eu/ui/components/alert) in place of the send button. A hidden word ("Correct", "Wrong") in the marked cards tells a screen reader the same. React and Vue: `question.result = { picked, correct }`, and `feedback` (React prop, Vue slot); Blade: `result` in the `question` array and a `feedback` slot.

#### Step view - after the answer

HTML:

```html
<div class="inline-size-cap-28">
  <div class="oc-block-step-view-question" data-answered>
    <span class="oc-block-step-view-kicker">Question · 20 points</span>
    <p class="oc-block-step-view-ask" id="oc-stepview-done-ask">In which year was the town hall built?</p>
    <fieldset class="oc-block-step-view-answers" aria-labelledby="oc-stepview-done-ask">
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-done" value="a" disabled><span>1890</span></label>
      <label class="oc-radio-item oc-radio-item--card" data-result="correct"><input class="oc-radio" type="radio" name="oc-stepview-done" value="b" disabled><span>1910</span><span class="oc-visually-hidden"> Correct</span></label>
      <label class="oc-radio-item oc-radio-item--card" data-result="wrong"><input class="oc-radio" type="radio" name="oc-stepview-done" value="c" disabled checked><span>1930</span><span class="oc-visually-hidden"> Wrong</span></label>
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-done" value="d" disabled><span>1950</span></label>
    </fieldset>
    <div class="oc-alert oc-alert--danger" role="status">
      <span class="oc-alert-icon" aria-hidden="true"><iconify-icon icon="mdi:close-circle-outline"></iconify-icon></span>
      <div class="oc-alert-body">
        <h4 class="oc-alert-title">Not quite: it was 1910</h4>
        <p class="oc-alert-description">0 points for this step. Walk on to the clock.</p>
      </div>
    </div>
  </div>
</div>
```

React:

```tsx
<BlockStepView
  title="Old gate"
  question={{
    text: "In which year was the town hall built?",
    options: ["1890", "1910", "1930", "1950"],
    result: { picked: 2, correct: 1 },
    feedback: <Alert variant="danger" icon="mdi:close-circle-outline" title="Not quite: it was 1910">0 points for this step.</Alert>,
  }}
/>
```

Vue:

```vue
<OcBlockStepView title="Old gate" :question="{ text: 'In which year …', options: ['1890', '1910', '1930', '1950'], result: { picked: 2, correct: 1 } }">
  <template #feedback><OcAlert variant="danger" icon="mdi:close-circle-outline" title="Not quite: it was 1910">0 points for this step.</OcAlert></template>
</OcBlockStepView>
```

Blade:

```blade
{{-- after checking: result locks the answers and marks the right and the wrong one; the feedback slot takes the place of the send button --}}
<x-oc::block.step-view title="Old gate" :question="[
    'kicker' => 'Question · 20 points',
    'text' => 'In which year was the town hall built?',
    'options' => ['1890', '1910', '1930', '1950'],
    'result' => ['picked' => 2, 'correct' => 1],
]">
    <x-slot:feedback>
        <x-oc::alert variant="danger" icon="mdi:close-circle-outline" title="Not quite: it was 1910">0 points for this step. Walk on to the clock.</x-oc::alert>
    </x-slot:feedback>
</x-oc::block.step-view>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StepAnswer extends Component
{
    /** @var list<string> */
    public array $options = ['1890', '1910', '1930', '1950'];

    public int $correct = 1;

    public ?int $picked = 2;

    public bool $answered = true;

    public function send(): void
    {
        if ($this->picked !== null && ! $this->answered) {
            $this->answered = true;
        }
    }

    public function render()
    {
        return view('livewire.step-answer');
    }
}

{{-- resources/views/livewire/step-answer.blade.php --}}
<div>
    {{-- the whole block: once answered, result locks the answers and marks them, and the feedback slot replaces the send button --}}
    <x-oc::block.step-view title="Old gate" :question="[
        'kicker' => 'Question · 20 points',
        'text' => 'In which year was the town hall built?',
        'options' => $options,
        'name' => 'answer',
        'value' => $picked,
        'result' => $answered ? ['picked' => $picked, 'correct' => $correct] : null,
        'hint' => $answered ? null : 'One try: your first answer counts.',
        'inputAttributes' => ['wire:model' => 'picked'],
        'sendAttributes' => ['wire:click' => 'send'],
    ]">
        <x-slot:feedback>
            <x-oc::alert :variant="$picked === $correct ? 'success' : 'danger'" :icon="$picked === $correct ? 'mdi:check-circle-outline' : 'mdi:close-circle-outline'"
                :title="$picked === $correct ? 'Right: it was '.$options[$correct] : 'Not quite: it was '.$options[$correct]">
                {{ $picked === $correct ? '20 points' : '0 points' }} for this step.
            </x-oc::alert>
        </x-slot:feedback>
    </x-oc::block.step-view>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:close-circle-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="inline-size-cap-28">
      <div class="oc-block-step-view-question" data-answered>
        <span class="oc-block-step-view-kicker">Question · 20 points</span>
        <p class="oc-block-step-view-ask" id="oc-stepview-done-ask">In which year was the town hall built?</p>
        <fieldset class="oc-block-step-view-answers" aria-labelledby="oc-stepview-done-ask">
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-done" value="a" disabled><span>1890</span></label>
          <label class="oc-radio-item oc-radio-item--card" data-result="correct"><input class="oc-radio" type="radio" name="oc-stepview-done" value="b" disabled><span>1910</span><span class="oc-visually-hidden"> Correct</span></label>
          <label class="oc-radio-item oc-radio-item--card" data-result="wrong"><input class="oc-radio" type="radio" name="oc-stepview-done" value="c" disabled checked><span>1930</span><span class="oc-visually-hidden"> Wrong</span></label>
          <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-stepview-done" value="d" disabled><span>1950</span></label>
        </fieldset>
        <div class="oc-alert oc-alert--danger" role="status">
          <span class="oc-alert-icon" aria-hidden="true">${my_app.icons.webicon("mdi:close-circle-outline")}</span>
          <div class="oc-alert-body">
            <h4 class="oc-alert-title">Not quite: it was 1910</h4>
            <p class="oc-alert-description">0 points for this step. Walk on to the clock.</p>
          </div>
        </div>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add step-view
# React, Vue and Blade
npx omniaui add step-view -f react
npx omniaui add step-view -f vue
npx omniaui add step-view -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/app-step-view.css`. `--oc-step-view-max` sets the width of the column (40rem).

| Class / attribute | Description |
| --- | --- |
| `article.oc-block-step-view` | Frame: one reading column (max 40rem, centered). Container query: answers in two columns from 34rem |
| `.oc-block-step-view-top` | Back button and the distance |
| `figure.oc-block-step-view-picture` | An img or svg. `--empty` + `data-number`: a flat surface with the number. `-badges`: solid badges on top |
| `.oc-block-step-view-title / -place / -text` | Heading, place line (icon + text) and the text |
| `.oc-block-step-view-task` | What to do here (accent bar on the left) |
| `.oc-block-step-view-blocks` | The content blocks: `details.oc-collapsible` (tip), `.oc-alert` (note), `.oc-btn` (link) and the countdown |
| `.oc-block-step-view-countdown` | `-countdown-label` + `-countdown-time`; `--oc-step-view-left` = width of the bar. Modifiers `--low`, `--done` |
| `.oc-block-step-view-question` | `-kicker`, `-ask`, `fieldset.-answers` (radio cards, equal heights), `-send`, `-hint` |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockStepView } from "@birdycom/omniaui-react";
<BlockStepView />
<!-- Vue -->
import { OcBlockStepView } from "@birdycom/omniaui-vue";
<OcBlockStepView />
<!-- Laravel Blade -->
<x-oc::block.step-view />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

### Source files

| File | Contains |
| --- | --- |
| `packages/blocks/src/parts/app-step-view.css` | Styles |
| `packages/blocks/blocks/step-view.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockStepView.tsx` / `packages/vue/src/blocks/OcBlockStepView.vue` | Wrappers |
| `resources/views/components/block/step-view.blade.php` | Laravel: `<x-oc::block.step-view>` |
