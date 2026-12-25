{{-- File: resources/views/components/chart-line.blade.php | Map: props -> geometry (smooth paths, percentages) -> figure (head, y axis,
     plot: svg series + hover columns, x axis, legend)
     OmniaUI line / area chart in inline SVG; tooltips open on :hover and :focus-visible, no JavaScript. Props: title, sub, value,
     series (array of ['name' => …, 'values' => [...], 'dashed' => ?]), labels (one per point, tooltips), xLabels (short axis labels),
     max (default: a round number above the data), rows (gridlines, 4), variant (line|area|spark: spark draws no axes, grid or legend),
     dots, label (aria-label of the points). Only what is passed is shown: no demo title, labels or data.
     0.18.0: null in values (or a shorter list) is a gap: no point, no dot, no tooltip row; min (bottom of the y axis,
     default 0 or a round number below a negative value); 0 as title, sub or value is shown; axisWidth (y axis column width,
     --oc-chart-line-axis-width: a number is pixels, a string a CSS length) so charts side by side start their plots on one line.
     0.19.2: fade (a soft fade to transparent under every series), selected (index of the one series to show; the others sit at 8 %;
     picking by a click in the legend is for React and Vue, Blade renders the chosen state). --}}
@props([
    'title' => null, 'sub' => null, 'value' => null, 'series' => [],
    'labels' => null, 'xLabels' => null, 'max' => null, 'min' => null, 'rows' => 4, 'variant' => 'line', 'dots' => true, 'label' => null, 'axisWidth' => null,
    'fade' => false, 'selected' => null,
])
@php
    $spark = $variant === 'spark';
    // 0.18.0: a number (or "48") is pixels, a string a CSS length; anything else (negative, ";" or quotes) is ignored
    $axisW = null;
    if (is_int($axisWidth) || is_float($axisWidth)) {
        $axisW = is_finite((float) $axisWidth) && $axisWidth >= 0 ? $axisWidth.'px' : null;
    } elseif (is_string($axisWidth) && trim($axisWidth) !== '') {
        $w = trim($axisWidth);
        $axisW = preg_match('/^\d+(\.\d+)?$/', $w) ? $w.'px' : (preg_match('~^[\w.%()+\-*/, ]+$~', $w) && ! str_starts_with($w, '-') ? $w : null);
    }
    // 0.19.2: only an index of a drawn series (0-4) isolates it
    $pick = is_int($selected) && $selected >= 0 && $selected < min(count($series), 5) ? $selected + 1 : null;
    $labels ??= [];
    $axis = $spark ? [] : ($xLabels ?? $labels);
    $legend = ! $spark && array_filter(array_map(fn ($s) => $s['name'] ?? '', $series), 'strlen');
    // Number with at most 2 decimals and no trailing zeros ("75", "37.5", "4.69"); round() halves away from zero, like the snippet.
    $n2 = fn (float $n): string => rtrim(rtrim(number_format(round($n, 2), 2, '.', ''), '0'), '.') ?: '0';
    // a drawn point: a number (null, '' or a missing point is a gap)
    $isPoint = fn ($v): bool => is_int($v) || is_float($v) || (is_string($v) && is_numeric($v));
    $all = array_values(array_map(fn ($v) => $v + 0, array_filter(array_merge([], ...array_map(fn ($s) => array_values($s['values'] ?? []), $series)), $isPoint)));
    $hi = max([0, ...$all]);
    $lo = min([0, ...$all]);
    $nice = function (float $value) use ($rows): float {
        $raw = $value / $rows;
        if ($raw <= 0) return $rows;
        $pow = 10 ** floor(log10($raw));
        foreach ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10] as $s) {
            if ($s * $pow >= $raw) return $s * $pow * $rows;
        }
        return 10 * $pow * $rows;
    };
    $bottom = $min;
    if ($max === null && $min === null && $lo < 0) {
        // negative values: a round step that puts both ends on whole gridlines
        $raw = ($hi - $lo) / $rows;
        for ($k = 0; $k < 40 && $bottom === null; $k++) {
            $pow = 10 ** floor(log10($raw));
            foreach ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10] as $s) {
                $step = $s * $pow;
                if ($step < $raw) continue;
                $b = floor($lo / $step) * $step;
                if ($b + $step * $rows >= $hi - 1e-9) { $bottom = $b; $max = $b + $step * $rows; break; }
            }
            $raw = $pow * 10;
        }
    }
    $max ??= $nice($hi);
    $bottom ??= $lo < 0 ? -$nice(-$lo) : 0;
    $span = ($max - $bottom) ?: 1;
    $points = max([0, ...array_map(fn ($s) => count($s['values'] ?? []), $series)]);
    // Smooth path through the points; control points stay between their two ends (same geometry as the snippet).
    // 0.18.0: x over the points of the longest series, gaps break the line, the area closes per run.
    $runs = function (array $values) use ($points, $bottom, $span, $isPoint): array {
        $out = [];
        $run = [];
        foreach (array_values($values) as $i => $v) {
            if (! $isPoint($v)) { if ($run) $out[] = $run; $run = []; continue; }
            $run[] = [$points > 1 ? $i / ($points - 1) * 100 : 50, 100 - ($v + 0 - $bottom) / $span * 100];
        }
        if ($run) $out[] = $run;
        return $out;
    };
    $runPath = function (array $pts) use ($n2): string {
        $count = count($pts);
        $clamp = fn ($v, $a, $b) => min(max($v, min($a, $b)), max($a, $b));
        $d = 'M'.$n2($pts[0][0]).' '.$n2($pts[0][1]);
        for ($i = 0; $i < $count - 1; $i++) {
            [$p0, $p1, $p2, $p3] = [$pts[$i - 1] ?? $pts[$i], $pts[$i], $pts[$i + 1], $pts[$i + 2] ?? $pts[$i + 1]];
            $c1 = [$p1[0] + ($p2[0] - $p0[0]) / 6, $clamp($p1[1] + ($p2[1] - $p0[1]) / 6, $p1[1], $p2[1])];
            $c2 = [$p2[0] - ($p3[0] - $p1[0]) / 6, $clamp($p2[1] - ($p3[1] - $p1[1]) / 6, $p1[1], $p2[1])];
            $d .= ' C'.$n2($c1[0]).' '.$n2($c1[1]).' '.$n2($c2[0]).' '.$n2($c2[1]).' '.$n2($p2[0]).' '.$n2($p2[1]);
        }
        return $d;
    };
    $path = fn (array $values): string => implode(' ', array_map($runPath, $runs($values)));
    $area = fn (array $values): string => implode(' ', array_map(fn ($pts) => $runPath($pts).' L'.$n2($pts[count($pts) - 1][0]).' 100 L'.$n2($pts[0][0]).' 100 Z', $runs($values)));
    $values = fn (int $i): string => implode(', ', array_map(fn ($s) => trim(($s['name'] ?? '').' '.$s['values'][$i]), array_filter($series, fn ($s) => $isPoint($s['values'][$i] ?? null))));
@endphp
<figure {{ $attributes->class(['oc-chart-line', 'oc-chart-line--'.$variant => $variant !== 'line', 'oc-chart-line--dots' => $dots, 'oc-chart-line--fade' => $fade])->merge(array_filter(['style' => $axisW ? '--oc-chart-line-axis-width: '.\Omniacss\Laravel\Attrs::css($axisW) : null, 'data-selected' => $pick])) }}>
    @if (filled($title) || filled($sub) || filled($value))
        <figcaption class="oc-chart-line__head">
            @if (filled($title))<span class="oc-chart-line__title">{{ $title }}</span>@endif
            @if (filled($sub))<span class="oc-chart-line__sub">{{ $sub }}</span>@endif
            @if (filled($value))<span class="oc-chart-line__value">{{ $value }}</span>@endif
        </figcaption>
    @endif
    <div class="oc-chart-line__body">
        @if (! $spark && $points > 0)
            <ul class="oc-chart-line__y" aria-hidden="true">@for ($i = 0; $i <= $rows; $i++)<li>{{ $n2($max - ($max - $bottom) / $rows * $i) }}</li>@endfor</ul>
        @endif
        <div class="oc-chart-line__plot"{!! $rows !== 4 ? ' style="--oc-chart-line-rows:'.(int) $rows.'"' : '' !!}>
            <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                @foreach ($series as $s)
                    @php($d = $path($s['values'] ?? []))
                    <g class="oc-chart-line__series">
                        <path class="oc-chart-line__area" d="{{ $area($s['values'] ?? []) }}"/>
                        <path @ocClass(['oc-chart-line__path', 'oc-chart-line__path--dashed' => $s['dashed'] ?? false]) d="{{ $d }}"/>
                    </g>
                @endforeach
            </svg>
            @if ($points > 0)
                <ul class="oc-chart-line__cols" style="--n:{{ $points }}"@if (filled($label)) aria-label="{{ $label }}"@endif>
                    @for ($i = 0; $i < $points; $i++)
                        <li class="oc-chart-line__col" style="--x:{{ $i }}" tabindex="0" aria-label="{{ filled($labels[$i] ?? null) ? $labels[$i].': ' : '' }}{{ $values($i) }}">@foreach ($series as $s)<i class="oc-chart-line__dot"{!! $isPoint($s['values'][$i] ?? null) ? ' style="--y:'.$n2(($s['values'][$i] + 0 - $bottom) / $span * 100).'%"' : ' hidden' !!}></i>@endforeach<span class="oc-chart-line__tip" aria-hidden="true">@if (filled($labels[$i] ?? null))<strong>{{ $labels[$i] }}</strong>@endif @foreach ($series as $s)<span class="oc-chart-line__row"{!! $isPoint($s['values'][$i] ?? null) ? '' : ' hidden' !!}>{{ $s['name'] ?? '' }}<b>{{ $isPoint($s['values'][$i] ?? null) ? $s['values'][$i] : '' }}</b></span>@endforeach</span></li>
                    @endfor
                </ul>
            @endif
        </div>
        @if ($axis)
            <ol class="oc-chart-line__x" aria-hidden="true">@foreach ($axis as $x)<li>{{ $x }}</li>@endforeach</ol>
        @endif
    </div>
    @if ($legend)
        <ul class="oc-chart-legend">@foreach ($series as $s)<li><span class="oc-chart-swatch"></span>{{ $s['name'] ?? '' }}</li>@endforeach</ul>
    @endif
</figure>
