<x-oc::block.about-timeline eyebrow="About us" title="Software for everyone. Since 2012." :timeline="[
    ['date' => '2012', 'text' => 'Company 1 is founded by two developers.'],
    ['date' => '2019', 'text' => 'New office and a first own product.'],
    ['date' => 'Today', 'text' => 'Own products and custom work, from web apps to desktop tools.', 'current' => true],
]">
    <x-slot:badge><strong>12+</strong>years of building software</x-slot:badge>
    <x-slot:text>
        <p>Company 1 started as an IT partner for local businesses. That practical experience is in every line of code we write today.</p>
        <p>You talk directly to the people who build your software. No layers in between.</p>
    </x-slot:text>
</x-oc::block.about-timeline>
