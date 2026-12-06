{{-- OmniaUI block: two-factor - Authenticator setup: QR, copyable key, OTP code and recovery codes. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-twofactor: Single-column wrapper
       .oc-block-twofactor-step: One step (heading + content)
       .oc-block-twofactor-center: Centered column for the QR code
       .oc-block-twofactor-qr: QR placeholder box (replace with your img/svg)
     Slots: QR code, setup key, code input, recovery codes
     Blade: <x-oc::block.two-factor> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): qr, key, code, recovery.
     0.18.0: props setup-key (copy field), recovery-codes (array), code-length (default 6), submit-label (default "Enable
       two-factor"); the key and the recovery codes only when you pass them (no demo key or codes); the QR placeholder stays.
--}}
@props(['qr' => null, 'key' => null, 'code' => null, 'recovery' => null, 'setupKey' => null, 'recoveryCodes' => null, 'codeLength' => 6, 'submitLabel' => 'Enable two-factor'])
@php
    $ocFilled = fn ($v) => isset($v) && ! is_array($v) && trim((string) $v) !== '';
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-twofactor']) }}>
  <section class="oc-block-twofactor-step">
    <div class="oc-heading oc-heading--sm"><h2 class="oc-heading-title">1. Scan the QR code</h2><p class="oc-heading-description">Use an authenticator app, or enter the key manually.</p></div>
    <div class="oc-block-twofactor-center">
      <div class="oc-block-twofactor-qr" role="img" aria-label="QR code">{{ $ocFilled($qr) ? $qr : 'QR code' }}</div>
      @if ($ocFilled($key))
      {{ $key }}
      @elseif ($ocFilled($setupKey))
      <div class="oc-copy-field"><input class="oc-copy-field-value" type="text" readonly value="{{ $setupKey }}" aria-label="Setup key"><button class="oc-copy-field-button" type="button">Copy</button></div>
      @endif
    </div>
  </section>
  <section class="oc-block-twofactor-step">
    <div class="oc-heading oc-heading--sm"><h2 class="oc-heading-title">2. Confirm with a code</h2></div>
    @if ($ocFilled($code))
    {{ $code }}
    @else
    <div class="oc-field">
      <label class="oc-field-label" for="oc-twofactor-code">Authentication code</label>
      <input class="oc-otp" id="oc-twofactor-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="{{ (int) $codeLength }}" style="--oc-otp-length: {{ (int) $codeLength }}">
    </div>
    @endif
    <button class="oc-btn" type="submit">{{ $submitLabel }}</button>
  </section>
  @if ($ocFilled($recovery))
  <section class="oc-block-twofactor-step">{{ $recovery }}</section>
  @elseif (is_array($recoveryCodes) && $recoveryCodes !== [])
  <section class="oc-block-twofactor-step">
    <div class="oc-recovery-codes">
      <h3 class="oc-recovery-codes-title">Recovery codes</h3>
      <p class="oc-recovery-codes-warning">Store these codes somewhere safe. Each code works once.</p>
      <ul class="oc-recovery-codes-list">@foreach ($recoveryCodes as $ocCode)<li>{{ $ocCode }}</li>@endforeach</ul>
      <div class="oc-recovery-codes-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Copy all</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Download .txt</button></div>
    </div>
  </section>
  @endif
</div>
