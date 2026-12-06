<x-oc::block.route-progress title="Route 1" meta="Team 1 · started at 10:05" :score="40" :done="3" :total="6"
    :steps="[
        ['name' => 'Old gate', 'sub' => 'Right answer', 'value' => '+20', 'state' => 'done', 'marker' => 1],
        ['name' => 'Market square', 'sub' => 'Wrong answer', 'value' => '0', 'state' => 'wrong', 'marker' => 2],
        ['name' => 'Team photo', 'sub' => 'Photo sent', 'value' => '+20', 'state' => 'done', 'marker' => 'mdi:camera-outline', 'markerLabel' => 'Photo task'],
        ['name' => 'Town hall', 'sub' => 'Market street 1', 'value' => '240 m', 'state' => 'current', 'marker' => 3],
        ['name' => 'River bridge', 'sub' => 'Quay 1', 'value' => '680 m', 'state' => 'todo', 'marker' => 4],
        ['name' => 'Finish', 'sub' => 'Opens after 4 steps', 'value' => '1.1 km', 'state' => 'locked', 'marker' => 'mdi:flag-checkered', 'markerLabel' => 'Finish'],
    ]">
    {{-- the next slot (the :next prop puts type first; it is covered in the tests) --}}
    <x-slot:next>
  <button class="oc-block-route-progress-next" type="button">
    <span class="oc-block-route-progress-next-icon" aria-hidden="true"><iconify-icon icon="mdi:walk"></iconify-icon></span>
    <span class="oc-block-route-progress-next-text">
      <span class="oc-block-route-progress-next-label">Now</span>
      <span class="oc-block-route-progress-next-title">Walk to step 3 · Town hall</span>
      <span class="oc-block-route-progress-next-sub">Market street 1</span>
    </span>
    <span class="oc-block-route-progress-next-meta">240 m</span>
  </button>
    </x-slot:next>
</x-oc::block.route-progress>
