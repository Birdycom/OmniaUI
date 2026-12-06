<x-oc::block.app-header toggle-for="oc-appbar-toggle">
<x-slot:nav>
    <ul class="oc-navmenu">
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Contacts</a></li>
      <li><a class="oc-navmenu-link" href="#">Companies</a></li>
      <li><a class="oc-navmenu-link" href="#">Segments</a></li>
    </ul>
</x-slot:nav>
<x-slot:actions>
    <div class="oc-theme-switch" role="radiogroup" aria-label="Theme">
      <label><input type="radio" name="oc-appbar-theme" value="light"> Light</label>
      <label><input type="radio" name="oc-appbar-theme" value="dark"> Dark</label>
    </div>
    <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" popovertarget="oc-appbar-user" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
    <div class="oc-dropdown-menu" id="oc-appbar-user" popover>
      <div class="oc-dropdown-label">user1@company1.example</div>
      <a class="oc-dropdown-item" href="#">Profile</a>
      <a class="oc-dropdown-item" href="#">Settings</a>
      <div class="oc-dropdown-separator"></div>
      <a class="oc-dropdown-item" href="#">Log out</a>
    </div>
</x-slot:actions>
</x-oc::block.app-header>
