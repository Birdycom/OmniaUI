<x-oc::block.team-list>
  <div class="oc-block-team-row">
    <div class="oc-user"><span class="oc-avatar">C1</span><span class="oc-user-text"><span class="oc-user-name">Contact 1</span><span class="oc-user-email">info@contact1.example</span></span></div>
    <div class="oc-block-team-meta"><span class="oc-badge">Owner</span></div>
  </div>
  <div class="oc-block-team-row">
    <div class="oc-user"><span class="oc-avatar">C2</span><span class="oc-user-text"><span class="oc-user-name">Contact 2</span><span class="oc-user-email">info@contact2.example</span></span></div>
    <div class="oc-block-team-meta">
      <span class="oc-badge oc-badge--secondary">Accountant</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" popovertarget="oc-team-menu" aria-label="Member actions">&hellip;</button>
      <div class="oc-dropdown-menu" id="oc-team-menu" popover>
        <a class="oc-dropdown-item" href="#">View profile</a>
        <a class="oc-dropdown-item" href="#">Change role</a>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item" type="button">Remove</button>
      </div>
    </div>
  </div>
  <div class="oc-block-team-row">
    <div class="oc-user"><span class="oc-avatar">C3</span><span class="oc-user-text"><span class="oc-user-name">Contact 3</span><span class="oc-user-email">info@contact3.example</span></span></div>
    <div class="oc-block-team-meta"><span class="oc-badge oc-badge--warning">Invited</span></div>
  </div>
</x-oc::block.team-list>
