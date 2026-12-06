<x-oc::block.route-steps title="Steps of Route 1" count="7 steps · 4 count"
    :kinds="[['value' => 'step', 'label' => 'Steps'], ['value' => 'photo', 'label' => 'Photo tasks'], ['value' => 'intro finish', 'label' => 'Start and finish']]">
    <li class="oc-block-route-steps-item" data-id="s1" data-kind="intro">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Welcome" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb" style="--oc-step-color: var(--color-indigo-60)"><iconify-icon icon="mdi:play-circle-outline" aria-hidden="true"></iconify-icon></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Welcome</span><span class="oc-block-route-steps-meta"><span>Intro</span><span>does not count</span></span></span>
      </button>
      <span class="oc-badge oc-badge--secondary oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-1" aria-label="Actions for Welcome"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-1" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s2" data-kind="step">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Old gate" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button" aria-current="true">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Old gate</span><span class="oc-block-route-steps-meta"><span>Question</span><span>20 points</span></span></span>
      </button>
      <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-2" aria-label="Actions for Old gate"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-2" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s3" data-kind="step">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Market square" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" class="oc-block-art-sky"/><circle cx="30" cy="11" r="5" class="oc-block-art-sun"/><path d="M0 40V28l10-8 9 7 7-5 14 10v8z" class="oc-block-art-land"/></svg></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Market square</span><span class="oc-block-route-steps-meta"><span>Question</span><span>20 points</span></span></span>
      </button>
      <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-3" aria-label="Actions for Market square"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-3" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s4" data-kind="step">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Town hall" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Town hall</span><span class="oc-block-route-steps-meta"><span>Text only</span></span></span>
      </button>
      <span class="oc-badge oc-badge--warning oc-block-route-steps-status">No question</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-4" aria-label="Actions for Town hall"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-4" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s5" data-kind="step">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move River bridge" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">River bridge</span><span class="oc-block-route-steps-meta"><span>Question</span><span>10 points</span></span></span>
      </button>
      <span class="oc-badge oc-badge--outline oc-block-route-steps-status">Draft</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-5" aria-label="Actions for River bridge"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-5" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s6" data-kind="photo">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Team photo" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb" style="--oc-step-color: var(--color-teal-60)"><iconify-icon icon="mdi:camera-outline" aria-hidden="true"></iconify-icon></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Team photo</span><span class="oc-block-route-steps-meta"><span>Photo task</span><span>does not count</span></span></span>
      </button>
      <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-6" aria-label="Actions for Team photo"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-6" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s7" data-kind="finish">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Finish" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb" style="--oc-step-color: var(--color-forestgreen-60)"><iconify-icon icon="mdi:flag-checkered" aria-hidden="true"></iconify-icon></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Finish</span><span class="oc-block-route-steps-meta"><span>Check-in</span></span></span>
      </button>
      <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-7" aria-label="Actions for Finish"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-7" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <x-slot:footer>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button"><iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon> Add step</button>
    <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button"><iconify-icon icon="mdi:camera-outline" aria-hidden="true"></iconify-icon> Add photo task</button>
    </x-slot:footer>
</x-oc::block.route-steps>
