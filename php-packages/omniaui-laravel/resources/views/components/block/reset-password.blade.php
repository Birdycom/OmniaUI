{{-- OmniaUI block: reset-password - Choose a new password: password with reveal, confirmation, a rules hint and submit. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-authpage: Page wrapper that centers one card. Modifier: --plain (page background instead of muted)
       .oc-block-authcard: Card column. Modifiers: --flat (no card chrome), --wide
       .oc-block-authcard-logo: Icon tile above the title
       .oc-block-authcard-head / -title / -text: Centered heading block, title and description
       .oc-block-authcard-fields / -row: Field stack and a justified row (remember me / forgot password)
       .oc-block-authcard-submit: Full-width submit button
       .oc-block-authcard-foot / -legal / -hint: Switch-form line, legal line, small helper text
       .oc-block-authcard-center: Centered column (OTP input)
       .oc-block-authsocial: Auto-fit grid of social buttons
       .oc-block-authduo: Split layout root (container query: two columns from 42rem of its own width). Modifier: --reverse
       .oc-block-authduo-grid / -panel / -form: Grid, brand panel (modifiers --image, --muted, --photo with style="--oc-authduo-photo: url(…)") and form column
       .oc-block-authduo-logo / -quote: Panel logo and quote
       .oc-block-authmin: Minimal centered column without a card
       .oc-separator-text: Divider with centered text (separator component)
     Blade: <x-oc::block.reset-password> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): title, text, fields, footer, default.
     The default slot replaces the whole content; each named slot replaces one region. Without them the block shows only the
       generic texts (title, labels, button): no demo content.
     Props (0.18.0, optional): fullPage (fills the viewport without the frame), noValidate (novalidate on the form), the field
       labels and placeholders, showLabel / hideLabel / toggleLabel (password button); footer, legal, links and quotes only
       when you pass them (no demo content).
     Props (0.17.0, optional): form (array of attributes merged onto the <form>, e.g. ['wire:submit' => 'login']; it can override action / method; a non-GET form gets @csrf (0.18.0: also without form)); heading-level (1 default; 2 renders the title as an h2 with the same look).
     0.18.1: attribute arrays (form, …Attributes, item attributes) go through Attrs::bag: values escaped (no
       attribute break-out with '"><script>'), names checked, href / src / action via Href::safe (no javascript:).
--}}
@props(['form' => null, 'headingLevel' => 1, 'title' => null, 'text' => null, 'fields' => null, 'footer' => null, 'fullPage' => false, 'noValidate' => false, 'passwordLabel' => 'New password', 'confirmLabel' => 'Confirm password', 'showLabel' => 'Show', 'hideLabel' => 'Hide', 'toggleLabel' => 'Toggle password visibility'])
@php
    $ocForm = \Omniacss\Laravel\Attrs::bag($form)->merge(['class' => 'oc-block-authcard', 'action' => '#', 'method' => 'post'] + ($noValidate ? ['novalidate' => true] : []));
    $ocHeading = (int) $headingLevel === 2 ? 'h2' : 'h1';
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-authpage oc-block-authpage--plain'.($fullPage ? ' oc-block-authpage--full' : '')]) }}>
    @if (! $slot->isEmpty())
        {{ $slot }}
    @else
  <form {{ $ocForm }}>
      @if (strtolower((string) $ocForm->get('method', 'get')) !== 'get') @csrf @endif
    <span class="oc-block-authcard-logo"><svg data-icon="mdi:lock-outline" class="" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 17a2 2 0 0 1-2-2c0-1.11.89-2 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2m6 3V10H6v10zm0-12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10c0-1.11.89-2 2-2h1V6a5 5 0 0 1 5-5a5 5 0 0 1 5 5v2zm-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3"/></svg></span>
    <div class="oc-block-authcard-head">
      <{{ $ocHeading }} class="oc-block-authcard-title">
          @if (isset($title) && trim((string) $title) !== '')
              {{ $title }}
          @else
          Set a new password
          @endif
      </{{ $ocHeading }}>
      <p class="oc-block-authcard-text">
          @if (isset($text) && trim((string) $text) !== '')
              {{ $text }}
          @else
          Your new password must differ from earlier ones
          @endif
      </p>
    </div>
    <div class="oc-block-authcard-fields">
        @if (isset($fields) && trim((string) $fields) !== '')
            {{ $fields }}
        @else
      <div class="oc-field">
        <label class="oc-field-label" for="oc-reset-password">{{ $passwordLabel }}</label>
        <div class="oc-input-reveal">
          <input class="oc-input" id="oc-reset-password" name="oc-reset-password" type="password" autocomplete="new-password" required>
          <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="{{ $toggleLabel }}" data-show="{{ $showLabel }}" data-hide="{{ $hideLabel }}">{{ $showLabel }}</button>
        </div>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-reset-confirm">{{ $confirmLabel }}</label>
        <div class="oc-input-reveal">
          <input class="oc-input" id="oc-reset-confirm" name="oc-reset-confirm" type="password" autocomplete="new-password" required>
          <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="{{ $toggleLabel }}" data-show="{{ $showLabel }}" data-hide="{{ $hideLabel }}">{{ $showLabel }}</button>
        </div>
      </div>
      <p class="oc-block-authcard-hint">At least 8 characters, with a number and a symbol.</p>
      <button class="oc-btn oc-block-authcard-submit" type="submit">Reset password</button>
        @endif
    </div>
    @if (isset($footer) && trim((string) $footer) !== '')
        <p class="oc-block-authcard-foot">{{ $footer }}</p>
    @endif
  </form>
    @endif
</div>
