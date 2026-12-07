<?php

// File: tests/ChatTest.php | Map: attachment (chip, list, image, thumb) -> message (+ list, divider) -> message thread -> prose
//   -> chart line (paths equal the snippet)
// Chat and content Blade components: each renders the same classes and attributes as its snippet.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class ChatTest extends TestCase
{
    public function test_attachment_chip_derives_type_and_icon_from_the_name(): void
    {
        $html = $this->render('<x-oc::attachment name="Plan.xlsx" size="86 KB" href="#p" />');

        $this->assertElement($html, 'a', 'oc-attachment oc-attachment--sheet', ['href' => '#p', 'download' => null]);
        $this->assertStringContainsString('<span class="oc-attachment__icon" aria-hidden="true">XLS</span>', $html);
        $this->assertStringContainsString('<span class="oc-attachment__size">86 KB</span>', $html);
    }

    public function test_attachment_states_and_remove_button(): void
    {
        $up = $this->render('<x-oc::attachment name="Note.pdf" state="uploading" :progress="65" removable />');
        $this->assertElement($up, 'div', 'oc-attachment oc-attachment--pdf oc-attachment--uploading', ['style' => '--oc-attachment-progress:65%']);
        $this->assertStringContainsString('<span class="oc-attachment__size" role="status">Uploading… 65%</span>', $up);
        $this->assertStringContainsString('aria-label="Cancel upload of Note.pdf"', $up);

        $err = $this->render('<x-oc::attachment name="IMG_2048.heic" size="Larger than 25 MB" state="error" removable />');
        $this->assertElement($err, 'div', 'oc-attachment oc-attachment--image oc-attachment--error');
        $this->assertStringContainsString('>HEIC</span>', $err);
        $this->assertStringContainsString('aria-label="Remove IMG_2048.heic"', $err);
    }

    public function test_attachment_list_image_and_thumb(): void
    {
        // 0.18.1: no demo files; the files are passed in
        $list = $this->render('<x-oc::attachment.list stack :items="$items" />', ['items' => [['name' => 'Quote 1.pdf', 'size' => '1.2 MB', 'href' => '#quote.pdf'], ['name' => 'Measurements.xlsx', 'size' => '86 KB', 'href' => '#measurements.xlsx'], ['name' => 'Contract.docx', 'size' => '240 KB', 'href' => '#contract.docx'], ['name' => 'Plans.zip', 'size' => '14.8 MB', 'href' => '#plans.zip']]]);
        $this->assertElement($list, 'ul', 'oc-attachment-list oc-attachment-list--stack', ['aria-label' => 'Files in this message']);
        $this->assertSame(4, substr_count($list, '<li> <a '));
        $this->assertElement($list, 'a', 'oc-attachment oc-attachment--zip', ['href' => '#plans.zip', 'download' => null]);

        $image = $this->render('<x-oc::attachment.image href="#s.jpg" alt="Sample" :art="6" caption="s.jpg · 2.1 MB" />');
        $this->assertStringContainsString('<span class="oc-media-art oc-media-art--6" role="img" aria-label="Sample"></span>', $image);

        $thumb = $this->render('<x-oc::attachment.thumb alt="Shot" remove-label="Remove shot.png" />');
        $this->assertElement($thumb, 'div', 'oc-attachment-thumb');
        $this->assertStringContainsString('aria-label="Remove shot.png"', $thumb);
    }

    public function test_message_renders_quote_status_and_actions(): void
    {
        $html = $this->render('<x-oc::message direction="out" avatar="C6" time="09:20" datetime="2026-10-14T09:20" status="read" status-icon continued label="You, 09:20"
            :quote="[\'href\' => \'#q\', \'sender\' => \'Lisa\', \'text\' => \'Which?\']" text="Calacatta." :actions="[[\'name\' => \'reply\', \'label\' => \'Reply\']]" />');

        $this->assertElement($html, 'article', 'oc-message oc-message--out oc-message--continued', ['aria-label' => 'You, 09:20']);
        $this->assertStringContainsString('<a class="oc-message__quote" href="#q"><strong>Lisa</strong><span>Which?</span></a>', $html);
        $this->assertStringContainsString('<p class="oc-message__meta"><time datetime="2026-10-14T09:20">09:20</time><span class="oc-message__status oc-message__status--read"><svg', $html);
        $this->assertElement($html, 'button', 'oc-message__action', ['aria-label' => 'Reply']);
    }

    public function test_message_list_items_have_dividers_and_attachment_kinds(): void
    {
        // 0.18.0: no demo conversation without items; the log label is generic
        $empty = $this->render('<x-oc::message.list />');
        $this->assertSame('<div class="oc-message-list" role="log" aria-label="Conversation"> </div>', $empty);

        $html = $this->render(<<<'BLADE'
            <x-oc::message.list label="Conversation with Customer 1" :items="[['divider' => 'Tuesday 14 October'], ['sender' => 'Customer 1', 'avatar' => 'C1', 'text' => 'Hello', 'id' => 'oc-message-demo-question'], ['divider' => 'Customer 1 marked this question as answered', 'system' => true]]" />
            BLADE);
        $this->assertElement($html, 'div', 'oc-message-list', ['role' => 'log', 'aria-label' => 'Conversation with Customer 1']);
        $this->assertStringContainsString('<div class="oc-message-divider oc-message-divider--system" role="note"><span>Customer 1 marked this question as answered</span></div>', $html);
        $this->assertStringContainsString('id="oc-message-demo-question"', $html);

        $thumbs = $this->render('<x-oc::message avatar="C4" :attachments="[[\'kind\' => \'thumb\', \'alt\' => \'Tile\', \'art\' => 4]]" />');
        $this->assertStringContainsString('<div class="oc-message__attachments"> <div class="oc-attachment-list"> <span class="oc-attachment-thumb">', $thumbs);
    }

    public function test_message_thread_renders_header_composer_overlay_and_script_once(): void
    {
        $html = $this->render(<<<'BLADE'
            <x-oc::message-thread id="t" busy title="Kitchen worktop" :participants="[['initials' => 'C1', 'name' => 'Customer 1']]" :menu="[['label' => 'Mark as unread']]" /><x-oc::message-thread id="u" note="Closed" busy-title="" />
            BLADE);

        $this->assertElement($html, 'section', 'oc-message-thread', ['aria-labelledby' => 't-title', 'aria-busy' => 'true']);
        $this->assertStringContainsString('popovertarget="t-menu" aria-label="Conversation actions"', $html);
        $this->assertStringContainsString('<span class="oc-avatar oc-tooltip" data-tooltip="Customer 1">C1</span>', $html);
        $this->assertStringContainsString('<textarea class="oc-chat-composer__input" id="t-input" name="message" rows="1" placeholder="Type your reply…" required></textarea>', $html);
        $this->assertStringContainsString('<p class="oc-message-thread__note">Closed</p>', $html);
        $this->assertSame(1, substr_count($html, 'oc-message-thread__busy'));
        $this->assertSame(1, substr_count($html, '<script>'));
        // 0.18.0: u has no title, meta, people, status or menu: no header, the section is labelled "Conversation"
        $this->assertStringContainsString('<section aria-label="Conversation" class="oc-message-thread"> <div class="oc-message-thread__scroll"', $html);
        $this->assertSame(1, substr_count($html, 'oc-message-thread__header'));
    }

    public function test_message_thread_without_props_shows_no_demo_content(): void
    {
        $html = $this->render('<x-oc::message-thread id="t" />');

        $this->assertDoesNotMatchRegularExpression('/Customer \d|Project 1|Urgent|Kitchen|oc-message--|oc-message-divider|oc-dropdown-menu|oc-avatar/', preg_replace('/<script>.*<\/script>/s', '', $html));
        $this->assertStringContainsString('<div class="oc-message-list"> </div>', $html);
        $this->assertStringContainsString('placeholder="Type your reply…"', $html);
        $this->assertStringContainsString('<span class="oc-chat-composer__hint">Ctrl + Enter to send</span>', $html);
        $this->assertStringContainsString('<strong>Sending message…</strong>', $html);
    }

    public function test_prose_renders_its_text_and_size_modifier(): void
    {
        // 0.18.1: no demo article; the text is the slot
        $html = $this->render('<x-oc::prose size="lg"><p class="oc-prose-lead">Intro</p></x-oc::prose>');
        $this->assertElement($html, 'article', 'oc-prose oc-prose--lg');
        $this->assertStringContainsString('<p class="oc-prose-lead">', $html);

        $this->assertStringContainsString('<div class="oc-prose oc-prose--full"> <p>Own</p> </div>', $this->render('<x-oc::prose as="div" full><p>Own</p></x-oc::prose>'));
    }

    public function test_chart_line_paths_equal_the_snippet(): void
    {
        $html = $this->render(<<<'BLADE'
            <x-oc::chart-line title="Visitors" sub="January – June 2026" label="Visitors per month"
                :series="[['name' => 'Desktop', 'values' => [186, 305, 237, 73, 209, 214]], ['name' => 'Mobile', 'values' => [80, 200, 120, 190, 130, 140]]]"
                :labels="['January', 'February', 'March', 'April', 'May', 'June']" :x-labels="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']" />
            BLADE);
        preg_match_all('/class="oc-chart-line__path" d="([^"]+)"/', file_get_contents(dirname(__DIR__, 3).'/packages/ui/snippets/chart-line.html'), $expected);

        $this->assertElement($html, 'figure', 'oc-chart-line oc-chart-line--dots');
        foreach ($expected[1] as $d) {
            $this->assertStringContainsString('<path class="oc-chart-line__path" d="'.$d.'"/>', $html);
        }
        $this->assertStringContainsString('<li>320</li><li>240</li><li>160</li><li>80</li><li>0</li>', $html);
        $this->assertStringContainsString('aria-label="January: Desktop 186, Mobile 80"><i class="oc-chart-line__dot" style="--y:58.13%"></i><i class="oc-chart-line__dot" style="--y:25%"></i>', $html);
        $this->assertStringContainsString('<li>Jan</li>', $html);
    }

}
