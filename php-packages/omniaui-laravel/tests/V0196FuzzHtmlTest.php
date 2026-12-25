<?php

// File: tests/V0196FuzzHtmlTest.php
// Map: every <x-oc::…> component with hostile text in EVERY prop (A: as text, B: in a list of items, C: in one item)
//      -> markup, script or style that came from the text is a finding -> the prop "html" (trusted markup) is left out
// 0.19.6: text from a customer, order or product never becomes an element, an event handler, a script expression
// (x-…, wire:…, @…) or an extra CSS declaration. Links are covered by V0181FuzzHrefTest.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use DOMDocument;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Str;

class V0196FuzzHtmlTest extends TestCase
{
    public const PAYLOADS = [
        '\'"><xss-probe onprobe="1">',
        '</script></style></textarea></title><xss-probe>',
        "');probecall();//",
        'red;background:url(//probe.example/x)',
        'b onprobe=1 ',
    ];

    /** Props that are trusted by design (documented as such): html = markup, body-style = a whole style attribute from the developer. */
    public const TRUSTED = ['html', 'bodyStyle'];

    public function test_text_never_becomes_markup_script_or_style(): void
    {
        $rendered = 0;
        $this->assertSame([], self::fuzz(dirname(__DIR__).'/resources/views/components', 'oc', $rendered));
        $this->assertGreaterThan(500, $rendered, 'the fuzz rendered too few components');
    }

    /** @return array<string, list<string>> */
    public static function fuzz(string $dir, string $prefix, int &$rendered = 0): array
    {
        $out = [];
        $it = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($dir, \FilesystemIterator::SKIP_DOTS));
        foreach ($it as $file) {
            if (! str_ends_with($file->getFilename(), '.blade.php')) {
                continue;
            }
            $rel = str_replace('\\', '/', substr($file->getPathname(), strlen($dir) + 1));
            $name = preg_replace('/\.index$/', '', str_replace('/', '.', substr($rel, 0, -10)));
            $props = array_diff(self::propsOf($file->getPathname()), self::TRUSTED);
            foreach (self::PAYLOADS as $payload) {
                foreach (['A' => $payload, 'B' => [self::item($payload), self::item($payload)], 'C' => self::item($payload)] as $mode => $value) {
                    // One prop at a time (the others keep their default), then all props together.
                    foreach ([...array_map(fn ($p) => [$p], $props), $props] as $set) {
                        $data = array_fill_keys($set, $value);
                        $attrs = implode('', array_map(fn ($p) => ' :'.Str::kebab($p).'="$'.$p.'"', $set));
                        try {
                            $html = Blade::render('<x-'.$prefix.'::'.$name.$attrs.'>Slot 1</x-'.$prefix.'::'.$name.'>', $data);
                        } catch (\Throwable) {
                            continue; // a prop that needs another type
                        }
                        $rendered++;
                        foreach (self::scan($html) as $finding) {
                            $row = (count($set) === 1 ? $set[0] : '*').' '.$mode.' '.$finding;
                            if (! in_array($row, $out[$name] ?? [], true)) {
                                $out[$name][] = $row;
                            }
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
        if (! preg_match('/@props(\((?:[^()\']|\'(?:[^\'\\\\]|\\\\.)*\'|(?1))*\))/', $src, $m)) {
            return [];
        }
        preg_match_all("/'([A-Za-z_][A-Za-z0-9_]*)'\s*(=>|,|\])/", $m[1], $names);

        return array_values(array_unique($names[1]));
    }

    /** @return array<string, mixed> */
    private static function item(string $payload, int $depth = 0): array
    {
        $item = array_fill_keys(['label', 'title', 'name', 'text', 'value', 'key', 'id', 'description', 'sender', 'time', 'meta', 'badge',
            'price', 'unit', 'sku', 'initials', 'alt', 'caption', 'subtitle', 'note', 'tone', 'variant', 'color', 'class', 'status', 'module',
            'icon', 'size', 'date', 'email', 'phone', 'role', 'hint', 'placeholder', 'type', 'kind', 'art', 'target', 'width', 'align'], $payload);
        if ($depth < 2) {
            foreach (['items', 'children', 'links', 'actions', 'sections', 'groups', 'rows', 'columns', 'options', 'features', 'lines'] as $key) {
                $item[$key] = [self::item($payload, $depth + 1)];
            }
        }

        return $item;
    }

    /** @return list<string> */
    private static function scan(string $html): array
    {
        $bad = preg_match('/<xss-probe[\s>]/', $html) ? ['markup'] : [];
        if (! preg_match('/probe/', $html)) {
            return $bad;
        }
        $dom = new DOMDocument;
        @$dom->loadHTML('<?xml encoding="utf-8"?><body>'.$html.'</body>', LIBXML_NOERROR | LIBXML_NOWARNING);
        foreach ($dom->getElementsByTagName('*') as $el) {
            if (strtolower($el->tagName) === 'script' && str_contains($el->textContent, "');probecall()")) {
                $bad[] = '<script>';
            }
            foreach ($el->attributes as $a) {
                $n = strtolower($a->name);
                if ($n === 'onprobe') {
                    $bad[] = "<{$el->tagName} onprobe>";
                }
                // wire:key and wire:model hold a name, not an expression.
                if (preg_match('/^(on|x-|wire:(?!key|model)|@|:)/', $n) && str_contains($a->value, "');probecall()")) {
                    $bad[] = "<{$el->tagName} {$n}>";
                }
                if ($n === 'style' && preg_match('/;\s*background:url/', (string) preg_replace('/"[^"]*"|\'[^\']*\'/', '""', $a->value))) {
                    $bad[] = "<{$el->tagName} style>";
                }
            }
        }

        return array_values(array_unique($bad));
    }
}
