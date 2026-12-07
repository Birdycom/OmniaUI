{{-- OmniaUI block: auth-split - Sign-in with a brand panel (logo, quote) next to the form. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-authsplit: Grid root (two columns from 62rem)
       .oc-block-authsplit-brand: Left brand panel (primary gradient). Modifier --photo with style="--oc-authsplit-photo: url(…)" for a photo under a dark layer
       .oc-block-authsplit-logo: Logo link
       .oc-block-authsplit-quote: Quote (blockquote with p + footer)
       .oc-block-authsplit-form: Right column that centers the card
       .oc-block-authsplit-card: Form width limiter
       .oc-block-authsplit-title / -subtitle: Heading and sub line
       .oc-block-authsplit-fields / -row: Field stack and a justified row (remember me / forgot password)
     Slots: logo, quote, title, subtitle, fields, submit, footer link
     Blade: <x-oc::block.auth-split> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React and Vue; without them the block shows only the generic texts (title, labels, buttons): no
       logo, quote, subtitle, placeholder or forgot-password link.
     Blade slots (a plain string works too): logo (brand link content; the link is only there with it), quote (the quote; with
       quote-author it becomes the paragraph, without it the slot fills the whole blockquote), title (default "Welcome back"),
       subtitle, fields (replaces the fields, row and button).
     Props (optional): action (default #), method (default post), quote-author, submit-label (default "Sign in"), remember-label
       (default "Remember me"), forgot-href (the forgot-password link is only shown with it), forgot-label (default "Forgot
       password?"), email-placeholder, photo (image URL: .oc-block-authsplit-brand--photo with --oc-authsplit-photo),
       logo-href (default /), form (array of extra attributes on the form, e.g. ['wire:submit' => 'login'] for Livewire; it can
       also override action / method), heading-level (1 default; 2 renders the title as an h2 with the same look).
     0.18.1: logo-href, forgot-href, photo and the form action go through Href::safe (no javascript:, vbscript: or data:);
       without a safe logo-href the logo is a <span> with the same class, an unsafe action is left out, quotes and brackets in
       the photo URL are percent-encoded so it stays inside url('…').
     0.18.1: attribute arrays (form, …Attributes, item attributes) go through Attrs::bag: values escaped (no
       attribute break-out with '"><script>'), names checked, href / src / action via Href::safe (no javascript:).
--}}
@props(['action' => '#', 'method' => 'post', 'logo' => null, 'quote' => null, 'quoteAuthor' => null, 'title' => null, 'subtitle' => null, 'fields' => null, 'photo' => null, 'logoHref' => '/', 'form' => null, 'headingLevel' => 1, 'submitLabel' => 'Sign in', 'rememberLabel' => 'Remember me', 'forgotHref' => null, 'forgotLabel' => 'Forgot password?', 'emailPlaceholder' => null])
@php
    $ocFilled = fn ($v) => isset($v) && ! is_array($v) && trim((string) $v) !== '';
    $ocAuthSplitForm = \Omniacss\Laravel\Attrs::bag($form)
        ->merge(['class' => 'oc-block-authsplit-card', 'action' => $action, 'method' => $method]);
    $ocAuthSplitForm = $ocAuthSplitForm->has('action') && \Omniacss\Laravel\Href::safe($ocAuthSplitForm->get('action')) === null ? $ocAuthSplitForm->except('action') : $ocAuthSplitForm;
    $ocLogoHref = \Omniacss\Laravel\Href::safe($logoHref);
    $ocForgotHref = \Omniacss\Laravel\Href::safe($forgotHref);
    $ocPhoto = \Omniacss\Laravel\Href::safe($photo);
    $ocPhoto = $ocPhoto === null ? null : strtr($ocPhoto, ["'" => '%27', '"' => '%22', '(' => '%28', ')' => '%29', '\\' => '%5C',"\n" => '', "\r" => '']);
    $ocHeading = (int) $headingLevel === 2 ? 'h2' : 'h1';
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-authsplit']) }}>
  <aside class="oc-block-authsplit-brand{{ $ocPhoto ? ' oc-block-authsplit-brand--photo' : '' }}"@if ($ocPhoto) style="--oc-authsplit-photo: url('{{ $ocPhoto }}')"@endif>
    @if ($ocFilled($logo))
    @if ($ocLogoHref !== null)
    <a class="oc-block-authsplit-logo" href="{{ $ocLogoHref }}">{{ $logo }}</a>
    @else
    <span class="oc-block-authsplit-logo">{{ $logo }}</span>
    @endif
    @endif
    @if ($ocFilled($quote))
    <blockquote class="oc-block-authsplit-quote">
      @if ($ocFilled($quoteAuthor))
      <p>{{ $quote }}</p>
      <footer>{{ $quoteAuthor }}</footer>
      @else
      {{ $quote }}
      @endif
    </blockquote>
    @endif
  </aside>
  <div class="oc-block-authsplit-form">
    <form {{ $ocAuthSplitForm }}>@unless (strtolower((string) $ocAuthSplitForm->get('method', $method)) === 'get') @csrf @endunless
      <{{ $ocHeading }} class="oc-block-authsplit-title">{{ $ocFilled($title) ? $title : 'Welcome back' }}</{{ $ocHeading }}>
      @if ($ocFilled($subtitle))
      <p class="oc-block-authsplit-subtitle">{{ $subtitle }}</p>
      @endif
      <div class="oc-block-authsplit-fields">
        @if ($ocFilled($fields))
        {{ $fields }}
        @else
        <div class="oc-field">
          <label class="oc-field-label" for="oc-authsplit-email">E-mail</label>
          <input class="oc-input" id="oc-authsplit-email" name="email" type="email" autocomplete="username"@if ($emailPlaceholder) placeholder="{{ $emailPlaceholder }}"@endif required>
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="oc-authsplit-password">Password</label>
          <div class="oc-input-reveal">
            <input class="oc-input" id="oc-authsplit-password" name="password" type="password" autocomplete="current-password" required>
            <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
          </div>
        </div>
        <div class="oc-block-authsplit-row">
          <label><input class="oc-checkbox" type="checkbox" name="remember"> {{ $rememberLabel }}</label>
          @if ($ocForgotHref !== null)
          <a class="oc-link" href="{{ $ocForgotHref }}">{{ $forgotLabel }}</a>
          @endif
        </div>
        <button class="oc-btn w-full" type="submit">{{ $submitLabel }}</button>
        @endif
      </div>
    </form>
  </div>
</div>
