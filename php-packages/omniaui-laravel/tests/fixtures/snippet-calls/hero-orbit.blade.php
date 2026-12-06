@php
    $code = <<<'PHP'
    return [
      'erp'    => Product 1::class,
      'shop'   => Product 2::class,
      'design' => Product 3::class,
      'next'   => YourProject::class,
    ];
    PHP;
@endphp
<x-oc::block.hero-orbit eyebrow="Software studio · since 2012"
    lead="Business apps, websites and desktop tools. We design, build and maintain them, and stay your single point of contact."
    :marks="[
        ['glyph' => '◆', 'accent' => 'green'],
        ['glyph' => '◉', 'accent' => 'violet'],
        ['glyph' => '▲', 'accent' => 'orange'],
        ['glyph' => '★', 'accent' => 'cyan'],
        ['glyph' => '♥', 'accent' => 'red'],
        ['glyph' => '☀', 'accent' => 'yellow'],
    ]"
    code-title="products.php" :code="$code">
    <x-slot:title>One team for all your <span class="oc-text-gradient">software</span>.</x-slot:title>
    <x-slot:actions>
        <a class="oc-btn oc-btn--gradient oc-btn--lg" href="#products">See our products &rarr;</a>
        <a class="oc-btn oc-btn--glass oc-btn--lg" href="#contact">Start a project</a>
    </x-slot:actions>
</x-oc::block.hero-orbit>
