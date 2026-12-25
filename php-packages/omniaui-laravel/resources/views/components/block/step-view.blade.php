{{-- OmniaUI block: step-view - One step of a route or course as the visitor sees it: picture with badges, title, place, text, task, the content blocks (tip, note, link, countdown) and a question. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/step-view.html | Map: top row -> picture + badges -> title, place, text -> task -> blocks (tip, note, link, countdown) -> question (kicker, text, answers, send, hint)
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-step-view: Frame (container query: answers in two columns from 34rem)
       .oc-block-step-view-top: Back button and the distance
       figure.oc-block-step-view-picture: img or svg; modifier --empty + data-number: a flat surface with the step number. -badges: solid badges on top
       .oc-block-step-view-title / -place / -text: Heading, place line (icon + text) and the text of the step
       .oc-block-step-view-task: What to do here (accent bar)
       .oc-block-step-view-blocks: The content blocks, built from free components: details.oc-collapsible (tip), .oc-alert (note), .oc-btn (link) and
       .oc-block-step-view-countdown: -countdown-label + -countdown-time; --oc-step-view-left = width of the bar; modifiers --low, --done
       .oc-block-step-view-question: -kicker, -ask, fieldset.oc-block-step-view-answers (.oc-radio-item--card, equal heights), -send, -hint
     No JavaScript: your app runs the countdown (time text + --oc-step-view-left) and sends the answer.
     Blade: <x-oc::block.step-view> - attributes merge onto the root element. Written by hand (0.17.0), prop names as in the React block.
     Props and slots (a slot wins over its prop; a part only renders when it is given):
       back, distance (top row), picture (img or svg), number (without picture: a flat surface with
       this number), badges, title, place, task, blocks, question, title-id ('oc-stepview-title').
       question as an array: kicker, text, options (list of strings), value (index of the checked answer), name, sendLabel, hint,
       result ['picked' => i, 'correct' => i] (locks the answers and marks them), feedback (shown in place of the send button once
       there is a result), resultLabels ['correct' => .., 'wrong' => ..], inputAttributes (on every radio, e.g. wire:model),
       sendAttributes (on the send button, e.g. wire:click). Default slot: the text of the step.
       feedback slot (0.17.0): the feedback once there is a result (an <x-oc::alert>); wins over question['feedback'].
     0.18.0: no demo content without props or slots (no demo step, picture, blocks or question); aria-labelledby only with a
       title. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.1: attribute arrays (form, …Attributes, item attributes) go through Attrs::bag: values escaped (no
       attribute break-out with '"><script>'), names checked, href / src / action via Href::safe (no javascript:).
--}}
@props([
    'title' => null, 'blocks' => null, 'question' => null, 'back' => null, 'distance' => null, 'picture' => null, 'number' => null,
    'badges' => null, 'place' => null, 'task' => null, 'titleId' => 'oc-stepview-title', 'feedback' => null,
])
@php
    $filled = fn ($v) => $v !== null && $v !== false && trim((string) $v) !== '';
    $bag = fn ($a) => \Omniacss\Laravel\Attrs::bag($a);
@endphp
<article {{ $attributes->merge(['class' => 'oc-block-step-view', 'aria-labelledby' => $filled($title) ? $titleId : null]) }}>
  @if ($filled($back) || $filled($distance))
  <div class="oc-block-step-view-top">
    @if ($filled($back)){{ $back }}@else<span></span>@endif
    @if ($filled($distance)){{ $distance }}@endif
  </div>
  @endif
  @if ($filled($picture) || $number !== null || $filled($badges))
  <figure @ocClass(['oc-block-step-view-picture', 'oc-block-step-view-picture--empty' => ! $filled($picture)]) @if (! $filled($picture) && $number !== null) data-number="{{ $number }}" @endif>
    @if ($filled($picture)){{ $picture }}@endif
    @if ($filled($badges))<figcaption class="oc-block-step-view-badges">{{ $badges }}</figcaption>@endif
  </figure>
  @endif
  @if ($filled($title))
  <h2 class="oc-block-step-view-title" id="{{ $titleId }}">{{ $title }}</h2>
  @endif
  @if ($filled($place))
  <p class="oc-block-step-view-place"><x-oc::webicon name="mdi:map-marker-outline" bare fallback="iconify" /> {{ $place }}</p>
  @endif
  @if (! $slot->isEmpty())
  <div class="oc-block-step-view-text">
      {{ $slot }}
  </div>
  @endif
  @if ($filled($task))
  <p class="oc-block-step-view-task"><x-oc::webicon name="mdi:target" bare fallback="iconify" /> {{ $task }}</p>
  @endif
  @if ($filled($blocks))
  <div class="oc-block-step-view-blocks">
      {{ $blocks }}
  </div>
  @endif
  @if (is_array($question))
  @php
      $result = $question['result'] ?? null;
      $askId = $titleId.'-ask';
      $group = $question['name'] ?? $titleId.'-answer';
      $mark = function (int $i) use ($result) {
          if (! is_array($result)) {
              return null;
          }

          return $i === (int) $result['correct'] ? 'correct' : ($i === (int) $result['picked'] ? 'wrong' : null);
      };
      $checked = $question['value'] ?? (is_array($result) ? $result['picked'] : null);
  @endphp
  <div class="oc-block-step-view-question" @if (is_array($result)) data-answered @endif>
    @isset($question['kicker'])<span class="oc-block-step-view-kicker">{{ $question['kicker'] }}</span>@endisset
    <p class="oc-block-step-view-ask" id="{{ $askId }}">{{ $question['text'] ?? '' }}</p>
    <fieldset class="oc-block-step-view-answers" aria-labelledby="{{ $askId }}">
      @foreach ($question['options'] ?? [] as $i => $option)
      <label class="oc-radio-item oc-radio-item--card" @if ($mark($i)) data-result="{{ $mark($i) }}" @endif><input {{ $bag($question['inputAttributes'] ?? [])->merge(['class' => 'oc-radio', 'type' => 'radio', 'name' => $group, 'value' => $i]) }} @checked($checked !== null && (int) $checked === $i) @disabled(is_array($result))><span>{{ $option }}</span>@if ($mark($i))<span class="oc-visually-hidden"> {{ $mark($i) === 'correct' ? ($question['resultLabels']['correct'] ?? 'Correct') : ($question['resultLabels']['wrong'] ?? 'Wrong') }}</span>@endif</label>
      @endforeach
    </fieldset>
    @if (is_array($result))
    @if ($filled($feedback)){{ $feedback }}@else{{ $question['feedback'] ?? '' }}@endif
    @else
    <button {{ $bag($question['sendAttributes'] ?? [])->merge(['class' => 'oc-btn oc-btn--lg oc-block-step-view-send', 'type' => 'button']) }}>{{ $question['sendLabel'] ?? 'Send answer' }}</button>
    @endif
    @isset($question['hint'])<p class="oc-block-step-view-hint">{{ $question['hint'] }}</p>@endisset
  </div>
  @elseif ($filled($question))
  <div class="oc-block-step-view-question">
      {{ $question }}
  </div>
  @endif
</article>
