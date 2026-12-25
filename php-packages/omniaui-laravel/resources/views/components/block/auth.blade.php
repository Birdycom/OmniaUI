{{-- OmniaUI block: auth — Sign-in card. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.auth> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React; without them the card shows only the generic texts (title, labels, button): no
       subtitle, placeholder, social button or footer.
     Props (optional): title (default "Sign in"), subtitle, submitLabel (default "Sign in"), socialLabel (shows the divider and an
       outline button), dividerLabel (default "or continue with"), emailPlaceholder.
       Without the default slot the card is a form like React (0.18.0): POST with @csrf, labels tied to the fields, fields
       named email and password, a submit button. action (default none: posts to the current URL), method (default post),
       field-id (base of the field ids, default generated).
     Blade slots (a plain string works too): footer (text under the card), default (replaces the whole card content).
--}}
@props(['title' => 'Sign in', 'subtitle' => null, 'submitLabel' => 'Sign in', 'socialLabel' => null, 'dividerLabel' => 'or continue with', 'emailPlaceholder' => null, 'footer' => null, 'action' => null, 'method' => 'post', 'fieldId' => null])
@php
    $ocFilled = fn ($v) => isset($v) && ! is_array($v) && trim((string) $v) !== '';
    $ocId = $fieldId ?? 'oc-auth-'.substr(md5(uniqid('', true)), 0, 6);
    $ocMethod = strtolower((string) $method) === 'get' ? 'get' : 'post';
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-auth']) }}>
  @if (! $slot->isEmpty())
  <div class="oc-block-auth-card">
    {{ $slot }}
  </div>
  @else
  <form class="oc-block-auth-card" method="{{ $ocMethod }}"@if ($ocFilled($action)) action="{{ $action }}"@endif>
    @if ($ocMethod === 'post')
    @csrf
    @endif
    <h2>{{ $title }}</h2>
    @if ($ocFilled($subtitle))
    <p class="oc-block-subtitle">{{ $subtitle }}</p>
    @endif
    <div class="oc-form-group">
      <label class="oc-label" for="{{ $ocId }}-email">Email</label>
      <input class="oc-input" id="{{ $ocId }}-email" name="email" type="email" autocomplete="email"@if ($emailPlaceholder) placeholder="{{ $emailPlaceholder }}"@endif>
    </div>
    <div class="oc-form-group">
      <label class="oc-label" for="{{ $ocId }}-password">Password</label>
      <input class="oc-input" id="{{ $ocId }}-password" name="password" type="password" autocomplete="current-password">
    </div>
    <button class="oc-btn w-full" type="submit">{{ $submitLabel }}</button>
    @if ($ocFilled($socialLabel))
    <div class="oc-block-auth-divider">{{ $dividerLabel }}</div>
    <button class="oc-btn oc-btn--outline w-full" type="button">{{ $socialLabel }}</button>
    @endif
  </form>
  @endif
  @if ($ocFilled($footer))
  <div class="oc-block-auth-footer">{{ $footer }}</div>
  @endif
</div>
