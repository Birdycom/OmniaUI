{{-- OmniaUI card grid (0.17.0): a responsive grid of cards (.oc-card-grid: auto-fill columns of at least `min`). Props: min
     (--oc-card-min, default 17rem), gap (--oc-card-gap, default 1.25rem), bands (the cards share their rows, so bands, content
     and footers line up: .oc-card-grid--bands), wide (cards from 32rem), fit (fewer cards stretch over the full width), subgrid (0.18.0: the cards share the rows of
     the grid, so every part of a card starts on one line with the cards beside it: .oc-card-grid--subgrid), tracks (with
     subgrid: the rows of every card, --oc-card-tracks, e.g. "auto 1fr": equally high across rows too).
     Slot: the cards. --}}
@props(['min' => null, 'gap' => null, 'bands' => false, 'wide' => false, 'fit' => false, 'subgrid' => false, 'tracks' => null])
@php($ocCardGridStyle = trim(($min !== null ? '--oc-card-min: '.(is_numeric($min) ? $min.'rem' : \Omniacss\Laravel\Attrs::css($min)).'; ' : '').($gap !== null ? '--oc-card-gap: '.(is_numeric($gap) ? $gap.'rem' : \Omniacss\Laravel\Attrs::css($gap)).'; ' : '').(filled($tracks) && preg_match('~^[\w.%()+\-*/, ]+$~', (string) $tracks) ? '--oc-card-tracks: '.$tracks : ''), '; '))
<div {{ $attributes->class(['oc-card-grid', 'oc-card-grid--bands' => $bands, 'oc-card-grid--wide' => $wide, 'oc-card-grid--fit' => $fit, 'oc-card-grid--subgrid' => $subgrid])->merge($ocCardGridStyle !== '' ? ['style' => $ocCardGridStyle] : []) }}>{{ $slot }}</div>
