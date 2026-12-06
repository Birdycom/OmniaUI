<?php

// File: tests/V0181FuzzHrefTest.php
// Map: shared href cases (packages/ui/test/fixtures/href-cases.json) -> Href::safe -> fuzz over every <x-oc::…> component
//      with script URLs in its URL props (A: as the prop, B: in a list of items, C: in one item) -> only href props the
//      developer passes on the component itself stay open
// 0.18.1 (third round): a javascript:, vbscript: or data: URL from props or item data never reaches a link, a form action,
// a frame or a row link; an attribute break-out ('" onmouseover="…') never becomes an event handler. Same rule as the
// React and Vue fuzz tests (v0181-fuzz-href) and the Pro fuzz test.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use DOMDocument;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Str;
use Omniacss\Laravel\Href;

class V0181FuzzHrefTest extends TestCase
{
    public const PAYLOADS = [
        'javascript:alert(1)',
        ' JAVASCRIPT:alert(1)',
        "java\tscript:alert(1)",
        "java\nscript:alert(1)",
        "\x01javascript:alert(1)",
        '&#106avascript:alert(1)',
        '&#x6Aavascript:alert(1)',
        '&#0000106;avascript:alert(1)',
        'jav&Tab;ascript:alert(1)',
        'javascript&colon;alert(1)',
        '&amp;#106;avascript:alert(1)',
        'vbscript:msgbox(1)',
        'data:text/html,<b>x</b>',
        '" onmouseover="alert(1)',
        "'><img src=x onerror=alert(1)>",
    ];

    /** Prop names that carry a URL. */
    public const URLISH = '/(href|url|action|src|image|logo|link|thumb|poster|avatar|photo|cover|video|iframe|frame|preview|terms|cancel|back|checkout|continue)/i';

    /**
     * Coordinator decision 0.18.1: these components keep the href the developer passes on the component itself; only that
     * own href (toast: action-href) on the component's <a> is exempt. alpha-tabs and pagination build their links from the
     * developer's own href / href-for, not from item data.
     */
    public const OWN_HREF = ['button', 'link-card', 'link-arrow', 'launcher-card', 'next-teaser', 'back-link', 'item',
        'product-card', 'stat-card', 'table.sort', 'toast', 'alpha-tabs', 'pagination', 'version-banner'];

    /** @return list<array{value: string, safe: ?string}> */
    public static function sharedCases(): array
    {
        $file = dirname(__DIR__, 3).'/packages/ui/test/fixtures/href-cases.json';

        return json_decode((string) file_get_contents($file), true)['cases'];
    }

    public function test_href_safe_follows_the_shared_cases(): void
    {
        $cases = self::sharedCases();
        $this->assertGreaterThanOrEqual(30, count($cases));
        foreach ($cases as $case) {
            $this->assertSame($case['safe'], Href::safe($case['value']), json_encode($case['value']));
        }
    }

    /** 0.18.1 (fourth round): values that are no text (true, arrays, objects, NAN, INF) are no href, as in React, Vue and Pro. */
    public function test_href_safe_follows_the_shared_non_text_cases(): void
    {
        $file = dirname(__DIR__, 3).'/packages/ui/test/fixtures/href-cases.json';
        $others = json_decode((string) file_get_contents($file), true)['others'];
        $this->assertGreaterThanOrEqual(10, count($others));
        foreach ($others as $case) {
            $this->assertSame($case['safe'], Href::safe($case['value']), json_encode($case['value']));
        }
        foreach ([NAN, INF, -INF, new \stdClass] as $value) {
            $this->assertNull(Href::safe($value));
        }
    }

    /** 0.18.1 (fourth round): Attrs::clean leaves NAN and INF out and prints no URL attribute for a boolean. */
    public function test_attrs_clean_skips_nan_and_boolean_urls(): void
    {
        $clean = \Omniacss\Laravel\Attrs::clean(['data-n' => NAN, 'data-i' => INF, 'href' => -INF, 'action' => true,
            'formaction' => false, 'src' => true, 'disabled' => true, 'hidden' => false, 'data-x' => 1.5]);
        $this->assertArrayNotHasKey('data-n', $clean);
        $this->assertArrayNotHasKey('data-i', $clean);
        $this->assertArrayNotHasKey('href', $clean);
        $this->assertNull($clean['action']);
        $this->assertNull($clean['formaction']);
        $this->assertNull($clean['src']);
        $this->assertTrue($clean['disabled']);
        $this->assertFalse($clean['hidden']);
        $this->assertSame('1.5', $clean['data-x']);
        $html = (string) \Omniacss\Laravel\Attrs::bag(['action' => true, 'href' => true, 'disabled' => true]);
        $this->assertStringNotContainsString('action', $html);
        $this->assertStringNotContainsString('href', $html);
        $this->assertStringContainsString('disabled', $html);
        $this->assertStringNotContainsString('action=', (string) \Omniacss\Laravel\Attrs::bag(['action' => true])->merge(['action' => '#']));
    }

    /** 0.18.1 (fourth round): dropdown, navmenu and toc write no href="#" for an unsafe or missing href, but a span or button. */
    public function test_menus_and_toc_write_no_hash_href_without_a_safe_href(): void
    {
        $items = [['label' => 'Safe', 'href' => '/customers/1'], ['label' => 'Bad', 'href' => 'javascript:alert(1)'], ['label' => 'None']];

        $html = $this->render('<x-oc::dropdown :items="$items" />', ['items' => $items]);
        $this->assertStringNotContainsString('href="#"', $html);
        $this->assertSame(1, substr_count($html, '<a class="oc-dropdown-item" role="menuitem" href="/customers/1">'));
        $this->assertSame(2, substr_count($html, '<button class="oc-dropdown-item" role="menuitem" type="button">'));

        $nav = [['label' => 'Home', 'href' => '/'], ['label' => 'Bad', 'href' => 'vbscript:x', 'current' => true], ['label' => 'None'],
            ['label' => 'More', 'children' => $items]];
        $html = $this->render('<x-oc::navmenu :items="$items" />', ['items' => $nav]);
        $this->assertStringNotContainsString('href="#"', $html);
        $this->assertSame(1, substr_count($html, '<a class="oc-navmenu-link" href="/"'));
        $this->assertSame(2, substr_count($html, '<span class="oc-navmenu-link"'));
        $this->assertMatchesRegularExpression('#<span class="oc-navmenu-link"\s+aria-current="page"\s*>Bad</span>#', $html);
        $this->assertSame(1, substr_count($html, '<a class="oc-dropdown-item" href="/customers/1">'));
        $this->assertSame(2, substr_count($html, '<button class="oc-dropdown-item" type="button">'));

        $toc = [['label' => 'Install', 'href' => '#install'], ['label' => 'Bad', 'href' => 'data:text/html,x'], ['label' => 'None']];
        $html = $this->render('<x-oc::toc :items="$items" :groups="$groups" />', ['items' => $toc, 'groups' => [['label' => 'Group 1', 'items' => $toc]]]);
        $this->assertStringNotContainsString('href="#"', $html);
        $this->assertSame(2, substr_count($html, '<a class="oc-toc-link" href="#install"'));
        $this->assertSame(4, substr_count($html, '<span class="oc-toc-link"'));
    }

    public function test_no_script_url_from_props_or_item_data(): void
    {
        $dir = dirname(__DIR__).'/resources/views/components';
        $rendered = 0;
        $this->assertSame([], self::fuzz($dir, 'oc', $rendered));
        $this->assertGreaterThan(1000, $rendered, 'the fuzz rendered too few components');
    }

    /**
     * Renders every component in $dir with each payload and returns the findings (component => list), exemptions taken out.
     * $rendered counts the renders that worked (a guard against a fuzz that renders nothing).
     *
     * @return array<string, list<string>>
     */
    public static function fuzz(string $dir, string $prefix, int &$rendered = 0): array
    {
        $out = [];
        $it = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($dir, \FilesystemIterator::SKIP_DOTS));
        foreach ($it as $file) {
            if (! str_ends_with($file->getFilename(), '.blade.php')) {
                continue;
            }
            $rel = str_replace('\\', '/', substr($file->getPathname(), strlen($dir) + 1));
            $name = str_replace('/', '.', substr($rel, 0, -10));
            if (str_ends_with($name, '.index')) {
                $name = substr($name, 0, -6);
            }
            $props = self::propsOf($file->getPathname());
            foreach (self::PAYLOADS as $payload) {
                foreach (['A', 'B', 'C'] as $mode) {
                    $data = [];
                    $attrs = '';
                    foreach ($props as $prop) {
                        if (preg_match(self::URLISH, $prop)) {
                            $data[$prop] = $payload;
                        } elseif ($mode === 'B') {
                            $data[$prop] = [self::item($payload), self::item($payload)];
                        } elseif ($mode === 'C') {
                            $data[$prop] = self::item($payload);
                        } else {
                            continue;
                        }
                        $attrs .= ' :'.Str::kebab($prop).'="$'.$prop.'"';
                    }
                    try {
                        $html = Blade::render('<x-'.$prefix.'::'.$name.$attrs.'>Slot 1</x-'.$prefix.'::'.$name.'>', $data);
                    } catch (\Throwable) {
                        continue; // a component that needs other props: not about links
                    }
                    $rendered++;
                    foreach (self::scan($html) as $finding) {
                        if (in_array($name, self::OWN_HREF, true) && $finding === '<a href>') {
                            continue;
                        }
                        $row = $mode.' '.$finding;
                        if (! in_array($row, $out[$name] ?? [], true)) {
                            $out[$name][] = $row;
                        }
                    }
                }
            }
        }
        ksort($out);

        return $out;
    }

    /** @return list<string> */
    private static function propsOf(string $file): array
    {
        $src = (string) file_get_contents($file);
        $p = strpos($src, '@props(');
        if ($p === false) {
            return [];
        }
        $i = $p + 7;
        $depth = 0;
        $start = $i;
        $len = strlen($src);
        for (; $i < $len; $i++) {
            $c = $src[$i];
            if ($c === '[' || $c === '(') {
                $depth++;
            }
            if ($c === ']' || $c === ')') {
                if ($depth === 0) {
                    break;
                }
                $depth--;
            }
        }
        preg_match_all("/'([A-Za-z_][A-Za-z0-9_]*)'\s*(=>|,|\])/", substr($src, $start, $i - $start), $m);

        return array_values(array_unique($m[1]));
    }

    /** @return array<string, mixed> */
    private static function item(string $payload, int $depth = 0): array
    {
        $item = [
            'label' => 'Item 1', 'title' => 'Item 1', 'name' => 'Item 1', 'text' => 'Text 1', 'value' => 'v1', 'key' => 'k1', 'id' => 'i1',
            'href' => $payload, 'url' => $payload, 'src' => $payload, 'image' => $payload, 'thumb' => $payload, 'action' => $payload,
            'logoHref' => $payload, 'poster' => $payload, 'avatar' => $payload, 'link' => $payload, 'to' => $payload,
            'icon' => 'mdi:home', 'price' => 1, 'quantity' => 1, 'stock' => 1,
        ];
        if ($depth < 2) {
            foreach (['items', 'children', 'links', 'actions', 'sections', 'groups'] as $key) {
                $item[$key] = [self::item($payload, $depth + 1)];
            }
        }

        return $item;
    }

    /**
     * Attributes a browser follows as a link or a frame (img, video and audio sources are no script), and event handlers
     * that came from a payload.
     *
     * @return list<string>
     */
    private static function scan(string $html): array
    {
        $bad = [];
        $dom = new DOMDocument;
        @$dom->loadHTML('<?xml encoding="utf-8"?><body>'.$html.'</body>', LIBXML_NOERROR | LIBXML_NOWARNING);
        foreach ($dom->getElementsByTagName('*') as $el) {
            $tag = strtolower($el->tagName);
            foreach ($el->attributes as $a) {
                $n = strtolower($a->name);
                if (str_starts_with($n, 'on') && preg_match('/alert|msgbox/', $a->value)) {
                    $bad[] = "<{$tag} {$n}>";

                    continue;
                }
                $link = match (true) {
                    $n === 'href', $n === 'xlink:href' => in_array($tag, ['a', 'area', 'base', 'link', 'use', 'image'], true),
                    $n === 'action' => $tag === 'form',
                    $n === 'formaction' => in_array($tag, ['button', 'input'], true),
                    $n === 'data-oc-href' => true,
                    $n === 'src' => in_array($tag, ['iframe', 'frame', 'embed', 'script'], true),
                    $n === 'data' => $tag === 'object',
                    default => false,
                };
                if ($link && preg_match('/^(javascript|vbscript|data):/', strtolower((string) preg_replace('/[\x00-\x20\x7f]+/', '', $a->value)))) {
                    $bad[] = "<{$tag} {$n}>";
                }
            }
        }

        return array_values(array_unique($bad));
    }
}
