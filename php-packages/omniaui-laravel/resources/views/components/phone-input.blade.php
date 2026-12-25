{{-- File: resources/views/components/phone-input.blade.php | Map: props -> frame -> dial select -> tel input
     OmniaUI phone input. Props: name (number field), dialName, dial (selected code), countries (dial => label), value (national number), size (sm), error,
     dial-model (Livewire property for the dial code: wire:model on the select), dial-attributes (extra attributes for the select, e.g.
     ['wire:model.live' => 'dial'] or ['x-model' => 'dial']), dial-label (aria-label, default "Country code").
     Attributes go to the number input (wire:model="phone" binds the number). Join dial + number on the server.
     0.18.0: formats (dial => grouping, one # per digit, or a list of group sizes): the value is shown in the grouping of the
     selected dial (defaults: BE ### ## ## ##, NL/FR # ## ## ## ##, DE ### #### ####; others: 3, then pairs).
     0.18.0: with oc-form-extras.js the number is grouped while typing and again as soon as another country is picked
     (your formats travel along in data-oc-formats).
     0.18.1: attribute arrays (form, …Attributes, item attributes) go through Attrs::bag: values escaped (no
       attribute break-out with '"><script>'), names checked, href / src / action via Href::safe (no javascript:).
--}}
@props([
    'name' => 'phone',
    'dialName' => 'phone_dial',
    'dialModel' => null,
    'dialAttributes' => [],
    'dialLabel' => 'Country code',
    'dial' => '+32',
    'countries' => ['+32' => 'BE +32', '+31' => 'NL +31', '+33' => 'FR +33', '+49' => 'DE +49'],
    'value' => null,
    'size' => null,
    'error' => false,
    'formats' => [],
])
@php
    // National grouping of the selected dial: "### ## ## ##" or [3, 2, 2, 2]; digits beyond it follow in pairs.
    $ocPhoneFormats = array_replace(['+32' => '### ## ## ##', '+31' => '# ## ## ## ##', '+33' => '# ## ## ## ##', '+49' => '### #### ####'], (array) $formats);
    if (is_string($value) || is_int($value)) {
        // 0.18.0: the national digits, as oc-form-extras.js and the wrappers read them: "+32 470 ..." / "0032 470 ..." lose the
        // dial code, "0470 ..." its trunk 0 (not for Italy, San Marino, Vatican City), so dial + digits is a valid number
        $ocText = trim((string) $value);
        $ocDigits = preg_replace('/\D/', '', $ocText);
        $ocDialDigits = preg_replace('/\D/', '', (string) $dial);
        if (str_starts_with($ocText, '+') || str_starts_with($ocDigits, '00')) {
            if (! str_starts_with($ocText, '+')) {
                $ocDigits = substr($ocDigits, 2);
            }
            if ($ocDialDigits !== '' && str_starts_with($ocDigits, $ocDialDigits)) {
                $ocDigits = substr($ocDigits, strlen($ocDialDigits));
            }
        }
        if (! in_array((string) $dial, ['+39', '+378', '+379'], true)) {
            $ocDigits = preg_replace('/^0/', '', $ocDigits);
        }
        $ocFormat = $ocPhoneFormats[(string) $dial] ?? null;
        $ocSizes = is_array($ocFormat) ? array_values(array_filter(array_map('intval', $ocFormat))) : (is_string($ocFormat) && preg_match_all('/#+/', $ocFormat, $ocRuns) ? array_map('strlen', $ocRuns[0]) : [3]);
        $ocParts = [];
        $ocAt = 0;
        foreach ($ocSizes as $ocSize) {
            if ($ocAt >= strlen($ocDigits)) {
                break;
            }
            $ocParts[] = substr($ocDigits, $ocAt, $ocSize);
            $ocAt += $ocSize;
        }
        $ocRest = substr($ocDigits, $ocAt);
        if ($ocRest !== '') {
            array_push($ocParts, ...str_split($ocRest, 2));
        }
        $value = implode(' ', array_filter($ocParts, fn ($p) => $p !== ''));
    }
@endphp
<div @ocClass(['oc-phone-input', 'oc-phone-input--sm' => $size === 'sm', 'oc-phone-input--error' => $error]) @if (count((array) $formats)) data-oc-formats="{{ json_encode((array) $formats) }}" @endif>
    <select {{ \Omniacss\Laravel\Attrs::bag($dialAttributes)->class(['oc-phone-input-dial'])->merge(array_filter(['name' => $dialName, 'aria-label' => $dialLabel, 'wire:model' => $dialModel])) }}>
        @foreach ($countries as $code => $label)
            <option value="{{ $code }}" @selected((string) $dial === (string) $code)>{{ $label }}</option>
        @endforeach
    </select>
    <input {{ $attributes->class(['oc-phone-input-number'])->merge(['name' => $name, 'type' => 'tel', 'inputmode' => 'tel', 'autocomplete' => 'tel-national', 'value' => $value, 'aria-invalid' => $error ? 'true' : null]) }}>
</div>
