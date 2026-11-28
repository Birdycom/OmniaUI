<?php

// File: tests/V0180RichTextTest.php
// Map: x-oc::rich-text markup (root data attributes, toolbar groups, webicons, tooltips, link popover, file input, hidden value,
//      notice) -> value only escaped in the hidden input (never as HTML) -> paper / invalid / disabled / readonly -> labels + toolbar
// The rich text editor of 0.18.0 in Blade; rich-text.js does the editing (with squire-rte and DOMPurify).

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0180RichTextTest extends TestCase
{
    public function test_markup_toolbar_popover_and_hidden_value(): void
    {
        $html = $this->render('<x-oc::rich-text id="mail" name="body" placeholder="Write your message" label="Mail text" upload-url="/signature-images" :max-image-size="200000" min-height="7rem" value="<div>Dear {customer}</div>" />');
        $this->assertElement($html, 'div', 'oc-rich-text', [
            'id' => 'mail', 'data-oc-rich-text' => '', 'data-name' => 'body', 'data-placeholder' => 'Write your message',
            'data-oc-upload-url' => '/signature-images', 'data-oc-max-image-size' => '200000', 'style' => '--oc-rich-text-min-height: 7rem',
        ]);
        $this->assertElement($html, 'div', 'oc-rich-text__toolbar', ['role' => 'toolbar', 'aria-label' => 'Formatting', 'aria-controls' => 'mail-content']);
        $this->assertSame(5, substr_count($html, 'class="oc-toggle-group oc-toggle-group--spaced"'));
        $this->assertSame(10, substr_count($html, 'data-oc-rt="'));
        $this->assertStringContainsString('data-oc-rt="bold" aria-label="Bold" data-tooltip="Bold (Ctrl+B)" aria-pressed="false"', $html);
        $this->assertStringContainsString('data-oc-rt="link" aria-label="Link" data-tooltip="Link (Ctrl+K)" aria-pressed="false" popovertarget="mail-link"', $html);
        $this->assertStringContainsString('data-webicon="mdi:format-bold"', $html);
        $this->assertStringContainsString('data-webicon="mdi:redo"', $html);
        $this->assertStringNotContainsString(' title=', $html);
        $this->assertElement($html, 'div', 'oc-rich-text__content', ['id' => 'mail-content', 'aria-label' => 'Mail text']);
        $this->assertElement($html, 'div', 'oc-popover oc-rich-text__link', ['id' => 'mail-link', 'popover' => '']);
        $this->assertElement($html, 'input', 'oc-input', ['id' => 'mail-link-url', 'type' => 'text', 'inputmode' => 'url']);
        $this->assertElement($html, 'input', 'oc-rich-text__file', ['type' => 'file', 'accept' => 'image/png,image/jpeg,image/gif,image/webp']);
        $this->assertElement($html, 'input', 'oc-rich-text__value', ['type' => 'hidden', 'name' => 'body', 'value' => '<div>Dear {customer}</div>']);
        $this->assertElement($html, 'p', 'oc-rich-text__notice', ['role' => 'status', 'aria-live' => 'polite']);
    }

    public function test_the_value_is_never_printed_as_html(): void
    {
        $html = $this->render('<x-oc::rich-text name="body" :value="$v" />', ['v' => '<img src=x onerror="alert(1)"><script>alert(1)</script>"><b>x</b>']);
        $this->assertStringNotContainsString('<script>', $html);
        $this->assertStringNotContainsString('<img src=x', $html);
        $this->assertStringContainsString('value="&lt;img src=x onerror=&quot;alert(1)&quot;&gt;&lt;script&gt;', $html);
        // the content is empty until the script has sanitized the value
        $this->assertMatchesRegularExpression('/<div class="oc-rich-text__content"[^>]*><\/div>/', $html);
    }

    public function test_states_labels_and_toolbar(): void
    {
        $html = $this->render('<x-oc::rich-text paper invalid disabled name="body" :labels="[\'bold\' => \'Vet\']" :toolbar="[\'bold\', \'italic\', \'|\', \'undo\']" />');
        $this->assertElement($html, 'div', 'oc-rich-text oc-rich-text--paper oc-rich-text--error', ['data-oc-disabled' => '', 'aria-invalid' => 'true']);
        $this->assertStringContainsString('data-oc-labels="{&quot;bold&quot;:&quot;Vet&quot;}"', $html);
        $this->assertStringContainsString('aria-label="Vet" data-tooltip="Vet (Ctrl+B)"', $html);
        $this->assertSame(3, substr_count($html, 'data-oc-rt="'));
        $this->assertSame(2, substr_count($html, 'oc-toggle-group--spaced'));
        $this->assertStringNotContainsString('oc-rich-text__link', $html);
        $this->assertStringNotContainsString('oc-rich-text__file', $html);
        $this->assertSame(4, substr_count($html, ' disabled'));
        $this->assertMatchesRegularExpression('/class="oc-rich-text__value" name="body" value="" disabled/', $html);

        $ro = $this->render('<x-oc::rich-text readonly />');
        $this->assertStringContainsString('data-oc-readonly', $ro);
    }
}
