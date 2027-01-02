# Modal / Dialog

Source: https://omniaui.eu/ui/components/modal (version 0.19.10)

A modal on the native `<dialog>` element: focus trapping, Esc to close and a `::backdrop` come from the browser. Buttons open and close it with invoker commands, so no JavaScript is needed. Header, scrollable body and footer; sizes from sm to full.

## Examples

CSS-first: `command="show-modal"` and `command="close"` with `commandfor` open and close the dialog; `closedby="any"` also closes it when you click outside. The markup is also available as the snippet `packages/ui/snippets/modal.html`.

Click the button: the dialog opens with a backdrop. Escape, the close button or Cancel closes it again, without JavaScript.

#### Modal

HTML:

```html
<button class="oc-btn" command="show-modal" commandfor="oc-modal-demo">Open modal</button>

<dialog class="oc-modal" id="oc-modal-demo" closedby="any" aria-labelledby="oc-modal-demo-title">
  <div class="oc-modal-content">
    <div class="oc-modal-header">
      <h2 class="oc-modal-title" id="oc-modal-demo-title">Are you sure?</h2>
      <p class="oc-modal-description">This action cannot be undone.</p>
    </div>
    <div class="oc-modal-footer">
      <button class="oc-btn oc-btn--outline" command="close" commandfor="oc-modal-demo">Cancel</button>
      <button class="oc-btn oc-btn--destructive" command="close" commandfor="oc-modal-demo">Delete</button>
    </div>
  </div>
</dialog>
```

React:

```tsx
<Button onClick={() => setOpen(true)}>Open modal</Button>
<Modal
  open={open}
  onOpenChange={setOpen}
  title="Are you sure?"
  description="This action cannot be undone."
  footer={<>
    <ModalClose variant="outline">Cancel</ModalClose>
    <Button variant="destructive" onClick={() => { remove(); setOpen(false); }}>Delete</Button>
  </>}
/>
```

Vue:

```vue
<OcButton @click="open = true">Open modal</OcButton>
<OcModal v-model:open="open" title="Are you sure?" description="This action cannot be undone.">
  <template #footer="{ close }">
    <OcButton variant="outline" @click="close">Cancel</OcButton>
    <OcButton variant="destructive" @click="remove(); close()">Delete</OcButton>
  </template>
</OcModal>
```

Blade:

```blade
<x-oc::modal id="confirm-delete" title="Are you sure?" description="This action cannot be undone.">
    <x-slot:trigger><x-oc::button command="show-modal" commandfor="confirm-delete">Open modal</x-oc::button></x-slot:trigger>
    <x-slot:footer>
        <x-oc::button variant="outline" command="close" commandfor="confirm-delete">Cancel</x-oc::button>
        <x-oc::button variant="destructive" command="close" commandfor="confirm-delete">Delete</x-oc::button>
    </x-slot:footer>
</x-oc::modal>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class Contacts extends Component
{
    use WithOcModal;

    public function delete(): void
    {
        // Contact::findOrFail($this->contactId)->delete();
        $this->closeOcModal('delete');
    }

    public function render()
    {
        return view('livewire.contacts');
    }
}

{{-- resources/views/livewire/contacts.blade.php --}}
<div>
    <x-oc::button wire:click="openOcModal('delete')">Open modal</x-oc::button>
    <x-oc::wire.modal name="delete" title="Are you sure?" description="This action cannot be undone.">
        <x-slot:footer>
            <x-oc::button variant="outline" x-on:click="open = false">Cancel</x-oc::button>
            <x-oc::button variant="destructive" wire:click="delete">Delete</x-oc::button>
        </x-slot:footer>
    </x-oc::wire.modal>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn" command="show-modal" commandfor="oc-modal-demo">Open modal</button>

    <dialog class="oc-modal" id="oc-modal-demo" closedby="any" aria-labelledby="oc-modal-demo-title">
      <div class="oc-modal-content">
        <div class="oc-modal-header">
          <h2 class="oc-modal-title" id="oc-modal-demo-title">Are you sure?</h2>
          <p class="oc-modal-description">This action cannot be undone.</p>
        </div>
        <div class="oc-modal-footer">
          <button class="oc-btn oc-btn--outline" command="close" commandfor="oc-modal-demo">Cancel</button>
          <button class="oc-btn oc-btn--destructive" command="close" commandfor="oc-modal-demo">Delete</button>
        </div>
      </div>
    </dialog>
    """
}
```

### Why it closed: onOpenChange(open, details)

0.19.0: `onOpenChange(open, details)` in React and the `open-change` event of `OcModal` in Vue say why the dialog closed: `details.reason` is `"close"` (a close button), `"escape"` or `"backdrop"` (a click outside), `details.source` is `"user"` or `"api"`. The second argument is optional, so existing handlers keep working. In plain HTML the script in the HTML tab reads the same reasons from the dialog events.

#### Modal - open-change details

HTML:

```html
<div class="grid gap-0.7 justify-items-start">
  <button class="oc-btn" type="button" command="show-modal" commandfor="oc-modal-why">Open modal</button>
  <p class="oc-text-muted m-0" id="oc-modal-why-log" role="status">Close the dialog with Escape, a click outside or a button: the reason shows here.</p>
</div>

<dialog class="oc-modal" id="oc-modal-why" closedby="any" aria-labelledby="oc-modal-why-title">
  <div class="oc-modal-content">
    <div class="oc-modal-header">
      <h2 class="oc-modal-title" id="oc-modal-why-title">Archive Customer 1?</h2>
      <p class="oc-modal-description">You can restore it later from the archive.</p>
    </div>
    <div class="oc-modal-footer">
      <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-modal-why">Cancel</button>
      <button class="oc-btn" type="button" command="close" commandfor="oc-modal-why">Archive</button>
    </div>
  </div>
</dialog>
<script>
  {
    // Plain HTML: the dialog events give the same reasons as onOpenChange(open, details) in React and Vue.
    const dialog = document.getElementById("oc-modal-why");
    const log = document.getElementById("oc-modal-why-log");
    let reason = "close";
    dialog.addEventListener("keydown", (event) => { if (event.key === "Escape") reason = "escape"; });
    dialog.addEventListener("pointerdown", (event) => { if (event.target === dialog) reason = "backdrop"; });
    // A press on the dialog itself (its edge) that leaves it open is no backdrop click: forget it.
    dialog.addEventListener("pointerup", () => setTimeout(() => { if (dialog.open) reason = "close"; }));
    dialog.addEventListener("close", () => {
      log.textContent = `open-change: false, reason "${reason}", source "user"`;
      reason = "close";
    });
  }
</script>
```

React:

```tsx
import { useState } from "react";
import { Button, Modal, ModalClose } from "@birdycom/omniaui-react";

export function Example() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState("");
  return (
    <div className="grid gap-0.7 justify-items-start">
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <p className="oc-text-muted m-0" role="status">{log}</p>
      <Modal
        open={open}
        onOpenChange={(next, details) => {
          setOpen(next);
          setLog(`open-change: ${next}, reason "${details.reason}", source "${details.source}"`);
        }}
        title="Archive Customer 1?"
        description="You can restore it later from the archive."
        footer={<>
          <ModalClose variant="outline">Cancel</ModalClose>
          <ModalClose>Archive</ModalClose>
        </>}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcModal } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const open = ref(false);
const log = ref("");
function report(next: boolean, details: { reason: string; source: string }) {
  log.value = `open-change: ${next}, reason "${details.reason}", source "${details.source}"`;
}
</script>

<template>
  <div class="grid gap-0.7 justify-items-start">
    <OcButton @click="open = true">Open modal</OcButton>
    <p class="oc-text-muted m-0" role="status">{{ log }}</p>
    <OcModal v-model:open="open" title="Archive Customer 1?" description="You can restore it later from the archive." @open-change="report">
      <template #footer="{ close }">
        <OcButton variant="outline" @click="close">Cancel</OcButton>
        <OcButton @click="close">Archive</OcButton>
      </template>
    </OcModal>
  </div>
</template>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-0.7 justify-items-start">
      <button class="oc-btn" type="button" command="show-modal" commandfor="oc-modal-why">Open modal</button>
      <p class="oc-text-muted m-0" id="oc-modal-why-log" role="status">Close the dialog with Escape, a click outside or a button: the reason shows here.</p>
    </div>

    <dialog class="oc-modal" id="oc-modal-why" closedby="any" aria-labelledby="oc-modal-why-title">
      <div class="oc-modal-content">
        <div class="oc-modal-header">
          <h2 class="oc-modal-title" id="oc-modal-why-title">Archive Customer 1?</h2>
          <p class="oc-modal-description">You can restore it later from the archive.</p>
        </div>
        <div class="oc-modal-footer">
          <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-modal-why">Cancel</button>
          <button class="oc-btn" type="button" command="close" commandfor="oc-modal-why">Archive</button>
        </div>
      </div>
    </dialog>
    <script>
      {
        // Plain HTML: the dialog events give the same reasons as onOpenChange(open, details) in React and Vue.
        const dialog = document.getElementById("oc-modal-why");
        const log = document.getElementById("oc-modal-why-log");
        let reason = "close";
        dialog.addEventListener("keydown", (event) => { if (event.key === "Escape") reason = "escape"; });
        dialog.addEventListener("pointerdown", (event) => { if (event.target === dialog) reason = "backdrop"; });
        // A press on the dialog itself (its edge) that leaves it open is no backdrop click: forget it.
        dialog.addEventListener("pointerup", () => setTimeout(() => { if (dialog.open) reason = "close"; }));
        dialog.addEventListener("close", () => {
          log.textContent = `open-change: false, reason "$${reason}", source "user"`;
          reason = "close";
        });
      }
    </script>
    """
}
```

### Form with a body

`.oc-modal-body` scrolls when the content is taller than the screen; header and footer stay in place. `.oc-modal-close` adds the × button.

#### Modal - form

HTML:

```html
<button class="oc-btn" command="show-modal" commandfor="oc-modal-profile">Edit profile</button>

<dialog class="oc-modal" id="oc-modal-profile" closedby="any" aria-labelledby="oc-modal-profile-title">
  <div class="oc-modal-content">
    <button class="oc-modal-close" command="close" commandfor="oc-modal-profile" aria-label="Close">×</button>
    <div class="oc-modal-header">
      <h2 class="oc-modal-title" id="oc-modal-profile-title">Edit profile</h2>
      <p class="oc-modal-description">Make changes to your profile here.</p>
    </div>
    <div class="oc-modal-body">
      <div class="oc-field">
        <label class="oc-field-label" for="modal-name">Name</label>
        <input class="oc-input" id="modal-name" value="Customer 7">
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="modal-user">Username</label>
        <input class="oc-input" id="modal-user" value="@anna">
      </div>
    </div>
    <div class="oc-modal-footer">
      <button class="oc-btn oc-btn--outline" command="close" commandfor="oc-modal-profile">Cancel</button>
      <button class="oc-btn" command="close" commandfor="oc-modal-profile">Save changes</button>
    </div>
  </div>
</dialog>
```

React:

```tsx
<Button onClick={() => setOpen(true)}>Edit profile</Button>
<Modal
  open={open}
  onOpenChange={setOpen}
  closeButton
  title="Edit profile"
  description="Make changes to your profile here."
  footer={<>
    <ModalClose variant="outline">Cancel</ModalClose>
    <Button onClick={save}>Save changes</Button>
  </>}
>
  <div className="oc-modal-body">
    <FormField label="Name"><Input value={name} onChange={(e) => setName(e.target.value)} /></FormField>
    <FormField label="Username"><Input value={username} onChange={(e) => setUsername(e.target.value)} /></FormField>
  </div>
</Modal>
```

Vue:

```vue
<OcButton @click="open = true">Edit profile</OcButton>
<OcModal v-model:open="open" close-button title="Edit profile" description="Make changes to your profile here.">
  <OcFormField label="Name" v-slot="f"><OcInput :id="f.id" v-model="name" /></OcFormField>
  <OcFormField label="Username" v-slot="f"><OcInput :id="f.id" v-model="username" /></OcFormField>
  <template #footer="{ close }">
    <OcButton variant="outline" @click="close">Cancel</OcButton>
    <OcButton @click="save(); close()">Save changes</OcButton>
  </template>
</OcModal>
```

Blade:

```blade
<x-oc::modal id="edit-profile" close-button title="Edit profile" description="Make changes to your profile here.">
    <x-slot:trigger><x-oc::button command="show-modal" commandfor="edit-profile">Edit profile</x-oc::button></x-slot:trigger>
    <form id="profile-form" method="post" action="{{ route('profile.update') }}">
        @csrf
        <x-oc::form-field label="Name" for="profile-name" name="name"><x-oc::input id="profile-name" name="name" value="Customer 7" /></x-oc::form-field>
        <x-oc::form-field label="Username" for="profile-username" name="username"><x-oc::input id="profile-username" name="username" value="@anna" /></x-oc::form-field>
    </form>
    <x-slot:footer>
        <x-oc::button variant="outline" command="close" commandfor="edit-profile">Cancel</x-oc::button>
        <x-oc::button type="submit" form="profile-form">Save changes</x-oc::button>
    </x-slot:footer>
</x-oc::modal>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class EditProfile extends Component
{
    use WithOcModal;

    #[Validate('required|max:80')]
    public string $name = 'Customer 7';

    #[Validate('required|max:30')]
    public string $username = '@anna';

    public function save(): void
    {
        $this->validate();
        // auth()->user()->update($this->only('name', 'username'));
        $this->closeOcModal('profile');
    }

    public function render()
    {
        return view('livewire.edit-profile');
    }
}

{{-- resources/views/livewire/edit-profile.blade.php --}}
<div>
    <x-oc::button wire:click="openOcModal('profile')">Edit profile</x-oc::button>
    <x-oc::wire.modal name="profile" title="Edit profile" description="Make changes to your profile here.">
        <x-oc::form-field label="Name" for="profile-name" name="name"><x-oc::wire.input id="profile-name" model="name" /></x-oc::form-field>
        <x-oc::form-field label="Username" for="profile-username" name="username"><x-oc::wire.input id="profile-username" model="username" /></x-oc::form-field>
        <x-slot:footer>
            <x-oc::button variant="outline" x-on:click="open = false">Cancel</x-oc::button>
            <x-oc::button wire:click="save">Save changes</x-oc::button>
        </x-slot:footer>
    </x-oc::wire.modal>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn" command="show-modal" commandfor="oc-modal-profile">Edit profile</button>

    <dialog class="oc-modal" id="oc-modal-profile" closedby="any" aria-labelledby="oc-modal-profile-title">
      <div class="oc-modal-content">
        <button class="oc-modal-close" command="close" commandfor="oc-modal-profile" aria-label="Close">×</button>
        <div class="oc-modal-header">
          <h2 class="oc-modal-title" id="oc-modal-profile-title">Edit profile</h2>
          <p class="oc-modal-description">Make changes to your profile here.</p>
        </div>
        <div class="oc-modal-body">
          <div class="oc-field">
            <label class="oc-field-label" for="modal-name">Name</label>
            <input class="oc-input" id="modal-name" value="Customer 7">
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="modal-user">Username</label>
            <input class="oc-input" id="modal-user" value="@anna">
          </div>
        </div>
        <div class="oc-modal-footer">
          <button class="oc-btn oc-btn--outline" command="close" commandfor="oc-modal-profile">Cancel</button>
          <button class="oc-btn" command="close" commandfor="oc-modal-profile">Save changes</button>
        </div>
      </div>
    </dialog>
    """
}
```

### Sizes

`.oc-modal-content--sm`, `--lg`, `--xl` and `--full` change the width; the default sits in between.

#### Modal - sizes

HTML:

```html
<div class="gap-0.5 flex flex-wrap">
  <button class="oc-btn oc-btn--outline" command="show-modal" commandfor="oc-modal-sm">Small</button>
  <button class="oc-btn oc-btn--outline" command="show-modal" commandfor="oc-modal-lg">Large</button>
  <button class="oc-btn oc-btn--outline" command="show-modal" commandfor="oc-modal-full">Full</button>
</div>

<dialog class="oc-modal" id="oc-modal-sm" closedby="any" aria-label="Small modal">
  <div class="oc-modal-content oc-modal-content--sm">
    <div class="oc-modal-header"><h2 class="oc-modal-title">Small</h2><p class="oc-modal-description">For a short confirmation.</p></div>
    <div class="oc-modal-footer"><button class="oc-btn" command="close" commandfor="oc-modal-sm">OK</button></div>
  </div>
</dialog>
<dialog class="oc-modal" id="oc-modal-lg" closedby="any" aria-label="Large modal">
  <div class="oc-modal-content oc-modal-content--lg">
    <div class="oc-modal-header"><h2 class="oc-modal-title">Large</h2><p class="oc-modal-description">For forms with more fields.</p></div>
    <div class="oc-modal-footer"><button class="oc-btn" command="close" commandfor="oc-modal-lg">OK</button></div>
  </div>
</dialog>
<dialog class="oc-modal" id="oc-modal-full" closedby="any" aria-label="Full modal">
  <div class="oc-modal-content oc-modal-content--full">
    <div class="oc-modal-header"><h2 class="oc-modal-title">Full</h2><p class="oc-modal-description">Fills the screen, for editors and previews.</p></div>
    <div class="oc-modal-footer"><button class="oc-btn" command="close" commandfor="oc-modal-full">OK</button></div>
  </div>
</dialog>
```

React:

```tsx
<Button variant="outline" onClick={() => setOpen("sm")}>Small</Button>
<Button variant="outline" onClick={() => setOpen("lg")}>Large</Button>
<Button variant="outline" onClick={() => setOpen("full")}>Full</Button>

<Modal size="sm" open={open === "sm"} onOpenChange={(o) => setOpen(o ? "sm" : null)} title="Small" description="For a short confirmation." footer={<ModalClose>OK</ModalClose>} />
<Modal size="lg" open={open === "lg"} onOpenChange={(o) => setOpen(o ? "lg" : null)} title="Large" description="For forms with more fields." footer={<ModalClose>OK</ModalClose>} />
<Modal size="full" open={open === "full"} onOpenChange={(o) => setOpen(o ? "full" : null)} title="Full" description="Fills the screen, for editors and previews." footer={<ModalClose>OK</ModalClose>} />
```

Vue:

```vue
<OcButton variant="outline" @click="small = true">Small</OcButton>
<OcButton variant="outline" @click="large = true">Large</OcButton>
<OcButton variant="outline" @click="full = true">Full</OcButton>

<OcModal v-model:open="small" size="sm" title="Small" description="For a short confirmation.">
  <template #footer="{ close }"><OcButton @click="close">OK</OcButton></template>
</OcModal>
<OcModal v-model:open="large" size="lg" title="Large" description="For forms with more fields.">
  <template #footer="{ close }"><OcButton @click="close">OK</OcButton></template>
</OcModal>
<OcModal v-model:open="full" size="full" title="Full" description="Fills the screen, for editors and previews.">
  <template #footer="{ close }"><OcButton @click="close">OK</OcButton></template>
</OcModal>
```

Blade:

```blade
<x-oc::button variant="outline" command="show-modal" commandfor="modal-sm">Small</x-oc::button>
<x-oc::button variant="outline" command="show-modal" commandfor="modal-lg">Large</x-oc::button>
<x-oc::button variant="outline" command="show-modal" commandfor="modal-full">Full</x-oc::button>

<x-oc::modal id="modal-sm" size="sm" title="Small" description="For a short confirmation.">
    <x-slot:footer><x-oc::button command="close" commandfor="modal-sm">OK</x-oc::button></x-slot:footer>
</x-oc::modal>
<x-oc::modal id="modal-lg" size="lg" title="Large" description="For forms with more fields.">
    <x-slot:footer><x-oc::button command="close" commandfor="modal-lg">OK</x-oc::button></x-slot:footer>
</x-oc::modal>
<x-oc::modal id="modal-full" size="full" title="Full" description="Fills the screen, for editors and previews.">
    <x-slot:footer><x-oc::button command="close" commandfor="modal-full">OK</x-oc::button></x-slot:footer>
</x-oc::modal>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class ModalSizes extends Component
{
    use WithOcModal;

    public function render()
    {
        return view('livewire.modal-sizes');
    }
}

{{-- resources/views/livewire/modal-sizes.blade.php --}}
<div>
    <x-oc::button variant="outline" wire:click="openOcModal('small')">Small</x-oc::button>
    <x-oc::button variant="outline" wire:click="openOcModal('large')">Large</x-oc::button>
    <x-oc::button variant="outline" wire:click="openOcModal('full')">Full</x-oc::button>

    <x-oc::wire.modal name="small" size="sm" title="Small" description="For a short confirmation.">
        <x-slot:footer><x-oc::button x-on:click="open = false">OK</x-oc::button></x-slot:footer>
    </x-oc::wire.modal>
    <x-oc::wire.modal name="large" size="lg" title="Large" description="For forms with more fields.">
        <x-slot:footer><x-oc::button x-on:click="open = false">OK</x-oc::button></x-slot:footer>
    </x-oc::wire.modal>
    <x-oc::wire.modal name="full" size="full" title="Full" description="Fills the screen, for editors and previews.">
        <x-slot:footer><x-oc::button x-on:click="open = false">OK</x-oc::button></x-slot:footer>
    </x-oc::wire.modal>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.5 flex flex-wrap">
      <button class="oc-btn oc-btn--outline" command="show-modal" commandfor="oc-modal-sm">Small</button>
      <button class="oc-btn oc-btn--outline" command="show-modal" commandfor="oc-modal-lg">Large</button>
      <button class="oc-btn oc-btn--outline" command="show-modal" commandfor="oc-modal-full">Full</button>
    </div>

    <dialog class="oc-modal" id="oc-modal-sm" closedby="any" aria-label="Small modal">
      <div class="oc-modal-content oc-modal-content--sm">
        <div class="oc-modal-header"><h2 class="oc-modal-title">Small</h2><p class="oc-modal-description">For a short confirmation.</p></div>
        <div class="oc-modal-footer"><button class="oc-btn" command="close" commandfor="oc-modal-sm">OK</button></div>
      </div>
    </dialog>
    <dialog class="oc-modal" id="oc-modal-lg" closedby="any" aria-label="Large modal">
      <div class="oc-modal-content oc-modal-content--lg">
        <div class="oc-modal-header"><h2 class="oc-modal-title">Large</h2><p class="oc-modal-description">For forms with more fields.</p></div>
        <div class="oc-modal-footer"><button class="oc-btn" command="close" commandfor="oc-modal-lg">OK</button></div>
      </div>
    </dialog>
    <dialog class="oc-modal" id="oc-modal-full" closedby="any" aria-label="Full modal">
      <div class="oc-modal-content oc-modal-content--full">
        <div class="oc-modal-header"><h2 class="oc-modal-title">Full</h2><p class="oc-modal-description">Fills the screen, for editors and previews.</p></div>
        <div class="oc-modal-footer"><button class="oc-btn" command="close" commandfor="oc-modal-full">OK</button></div>
      </div>
    </dialog>
    """
}
```

### Round close button

`.oc-close--round` makes the close button a circle; it works on the close button of a modal, a sheet and a confirm or alert dialog. In React the components draw that button themselves: `closeRound` adds the class and `closeClassName` one of your own (Vue `close-round` and `close-class`, Blade the same). A modal and an alert dialog only get a close button when you ask for it: `closeButton`, or one of the two options. Open it and hover the cross.

#### Modal - round close button

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-modal-round">Open the notice</button>

<dialog class="oc-modal" id="oc-modal-round" closedby="any" aria-labelledby="oc-modal-round-title">
  <div class="oc-modal-content oc-modal-content--sm">
    <button class="oc-modal-close oc-close--round" type="button" command="close" commandfor="oc-modal-round" aria-label="Close">&times;</button>
    <div class="oc-modal-header">
      <h2 class="oc-modal-title" id="oc-modal-round-title">New version</h2>
      <p class="oc-modal-description">App 1 2.5.0 is ready. Your work is saved.</p>
    </div>
  </div>
</dialog>
```

React:

```tsx
import { useState } from "react";
import { Button, Modal } from "@birdycom/omniaui-react";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Open the notice</Button>
      {/* the same option on Sheet, ConfirmDialog and AlertDialog: closeRound (+ closeClassName for an extra class) */}
      <Modal open={open} onOpenChange={setOpen} size="sm" closeRound title="New version" description="App 1 2.5.0 is ready. Your work is saved." />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcButton, OcModal } from "@birdycom/omniaui-vue";

const open = ref(false);
</script>

<template>
  <OcButton variant="outline" @click="open = true">Open the notice</OcButton>
  <!-- the same option on OcSheet, OcConfirmDialog and OcAlertDialog: close-round (+ close-class for an extra class) -->
  <OcModal v-model:open="open" size="sm" close-round title="New version" description="App 1 2.5.0 is ready. Your work is saved." />
</template>
```

Blade:

```blade
<x-oc::modal id="notice" size="sm" close-round title="New version" description="App 1 2.5.0 is ready. Your work is saved.">
    <x-slot:trigger><x-oc::button variant="outline" command="show-modal" commandfor="notice">Open the notice</x-oc::button></x-slot:trigger>
</x-oc::modal>
{{-- also: <x-oc::sheet close-round close-class="my-close">, <x-oc::confirm-dialog close-round> --}}
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class ModalRoundCloseButton extends Component
{
    use WithOcModal;

    public string $version = '2.5.0';

    public function render()
    {
        return view('livewire.modal-round-close-button');
    }
}

{{-- resources/views/livewire/modal-round-close-button.blade.php --}}
<div>
    <x-oc::button variant="outline" wire:click="openOcModal('notice')">Open the notice</x-oc::button>
    {{-- close-round: the × in the corner is a round button; it sets the open state back to false --}}
    <x-oc::wire.modal name="notice" size="sm" close-round title="New version" :description="'App 1 '.$version.' is ready. Your work is saved.'" />
    {{-- also: close-button (a plain ×), close-class="my-close", and close-round on the sheet and the confirm dialog --}}
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-modal-round">Open the notice</button>

    <dialog class="oc-modal" id="oc-modal-round" closedby="any" aria-labelledby="oc-modal-round-title">
      <div class="oc-modal-content oc-modal-content--sm">
        <button class="oc-modal-close oc-close--round" type="button" command="close" commandfor="oc-modal-round" aria-label="Close">&times;</button>
        <div class="oc-modal-header">
          <h2 class="oc-modal-title" id="oc-modal-round-title">New version</h2>
          <p class="oc-modal-description">App 1 2.5.0 is ready. Your work is saved.</p>
        </div>
      </div>
    </dialog>
    """
}
```

### Compound Dialog

Build the dialog from parts: `Dialog` holds the open state (`open` + `onOpenChange`, or `defaultOpen`), `DialogTrigger` opens it, `DialogContent` is the `<dialog class="oc-modal">`, and `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter` and `DialogClose` fill it. Title and description become the accessible name and description. `asChild` on the trigger or close button puts the behaviour on your own element. `scroll` (or `DialogScrollContent`) keeps header and footer in place while the body scrolls. Vue has the same parts as `OcDialog…`; Blade as `<x-oc::dialog>` with `.trigger`, `.content`, `.header`, `.title`, `.description`, `.body`, `.footer` and `.close`, which work without JavaScript. `Modal` keeps its props API.

#### Modal - compound dialog

HTML:

```html
<button class="oc-btn" type="button" aria-haspopup="dialog" aria-controls="oc-dialog-terms" command="show-modal" commandfor="oc-dialog-terms">Read the terms</button>

<dialog class="oc-modal" id="oc-dialog-terms" closedby="any" aria-labelledby="oc-dialog-terms-title" aria-describedby="oc-dialog-terms-description">
  <div class="oc-modal-content oc-modal-content--scroll">
    <button class="oc-modal-close" type="button" command="close" commandfor="oc-dialog-terms" aria-label="Close">×</button>
    <div class="oc-modal-header">
      <h2 class="oc-modal-title" id="oc-dialog-terms-title">Terms of service</h2>
      <p class="oc-modal-description" id="oc-dialog-terms-description">Company 1, version 3.</p>
    </div>
    <div class="oc-modal-body">
      <p>1. Customer 1 uses the app for its own business.</p>
      <p>2. Invoices are sent to info@company1.example.</p>
      <p>3. Data stays in the region the customer chose.</p>
      <p>4. Either party can end the agreement with one month notice.</p>
      <p>5. Support answers within two working days.</p>
      <p>6. Changes to these terms are announced one month ahead.</p>
    </div>
    <div class="oc-modal-footer">
      <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-dialog-terms">Decline</button>
      <button class="oc-btn" type="button" command="close" commandfor="oc-dialog-terms">Accept</button>
    </div>
  </div>
</dialog>
```

React:

```tsx
import { useState } from "react";
import { Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@birdycom/omniaui-react";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>Read the terms</DialogTrigger>
      <DialogContent scroll>
        <DialogHeader>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>Company 1, version 3.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p>1. Customer 1 uses the app for its own business.</p>
          <p>2. Invoices are sent to info@company1.example.</p>
        </DialogBody>
        <DialogFooter>
          <DialogClose variant="outline">Decline</DialogClose>
          <DialogClose>Accept</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcDialog, OcDialogBody, OcDialogClose, OcDialogContent, OcDialogDescription, OcDialogFooter, OcDialogHeader, OcDialogTitle, OcDialogTrigger } from "@birdycom/omniaui-vue";

const open = ref(false);
</script>

<template>
  <OcDialog v-model:open="open">
    <OcDialogTrigger>Read the terms</OcDialogTrigger>
    <OcDialogContent scroll>
      <OcDialogHeader>
        <OcDialogTitle>Terms of service</OcDialogTitle>
        <OcDialogDescription>Company 1, version 3.</OcDialogDescription>
      </OcDialogHeader>
      <OcDialogBody>
        <p>1. Customer 1 uses the app for its own business.</p>
        <p>2. Invoices are sent to info@company1.example.</p>
      </OcDialogBody>
      <OcDialogFooter>
        <OcDialogClose>Decline</OcDialogClose>
        <OcDialogClose variant="default">Accept</OcDialogClose>
      </OcDialogFooter>
    </OcDialogContent>
  </OcDialog>
</template>
```

Blade:

```blade
{{-- No JavaScript: the trigger and the close buttons use command / commandfor with the id of the dialog. --}}
<x-oc::dialog id="oc-dialog-terms">
    <x-oc::dialog.trigger>Read the terms</x-oc::dialog.trigger>
    <x-oc::dialog.content scroll>
        <x-oc::dialog.header>
            <x-oc::dialog.title>Terms of service</x-oc::dialog.title>
            <x-oc::dialog.description>Company 1, version 3.</x-oc::dialog.description>
        </x-oc::dialog.header>
        <x-oc::dialog.body>
            <p>1. Customer 1 uses the app for its own business.</p>
            <p>2. Invoices are sent to info@company1.example.</p>
        </x-oc::dialog.body>
        <x-oc::dialog.footer>
            <x-oc::dialog.close>Decline</x-oc::dialog.close>
            <x-oc::dialog.close variant="default">Accept</x-oc::dialog.close>
        </x-oc::dialog.footer>
    </x-oc::dialog.content>
</x-oc::dialog>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TermsDialog extends Component
{
    public bool $showTerms = false;

    public function accept(): void
    {
        // store the acceptance for Customer 1 ...
        $this->showTerms = false;
    }

    public function render()
    {
        return view('livewire.terms-dialog');
    }
}

{{-- resources/views/livewire/terms-dialog.blade.php --}}
<div>
    {{-- model: the trigger sets $showTerms, the dialog follows it; Esc and the close buttons set it back to false. --}}
    <x-oc::dialog id="oc-dialog-terms" model="showTerms">
        <x-oc::dialog.trigger>Read the terms</x-oc::dialog.trigger>
        <x-oc::dialog.content scroll>
            <x-oc::dialog.header>
                <x-oc::dialog.title>Terms of service</x-oc::dialog.title>
                <x-oc::dialog.description>Company 1, version 3.</x-oc::dialog.description>
            </x-oc::dialog.header>
            <x-oc::dialog.body>
                <p>1. Customer 1 uses the app for its own business.</p>
                <p>2. Invoices are sent to info@company1.example.</p>
            </x-oc::dialog.body>
            <x-oc::dialog.footer>
                <x-oc::dialog.close>Decline</x-oc::dialog.close>
                <x-oc::button wire:click="accept">Accept</x-oc::button>
            </x-oc::dialog.footer>
        </x-oc::dialog.content>
    </x-oc::dialog>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn" type="button" aria-haspopup="dialog" aria-controls="oc-dialog-terms" command="show-modal" commandfor="oc-dialog-terms">Read the terms</button>

    <dialog class="oc-modal" id="oc-dialog-terms" closedby="any" aria-labelledby="oc-dialog-terms-title" aria-describedby="oc-dialog-terms-description">
      <div class="oc-modal-content oc-modal-content--scroll">
        <button class="oc-modal-close" type="button" command="close" commandfor="oc-dialog-terms" aria-label="Close">×</button>
        <div class="oc-modal-header">
          <h2 class="oc-modal-title" id="oc-dialog-terms-title">Terms of service</h2>
          <p class="oc-modal-description" id="oc-dialog-terms-description">Company 1, version 3.</p>
        </div>
        <div class="oc-modal-body">
          <p>1. Customer 1 uses the app for its own business.</p>
          <p>2. Invoices are sent to info@company1.example.</p>
          <p>3. Data stays in the region the customer chose.</p>
          <p>4. Either party can end the agreement with one month notice.</p>
          <p>5. Support answers within two working days.</p>
          <p>6. Changes to these terms are announced one month ahead.</p>
        </div>
        <div class="oc-modal-footer">
          <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-dialog-terms">Decline</button>
          <button class="oc-btn" type="button" command="close" commandfor="oc-dialog-terms">Accept</button>
        </div>
      </div>
    </dialog>
    """
}
```

### Class toggle

For existing scripts: a `div.oc-modal` with `.oc-modal-overlay` opens when your code adds `.is-open`. Focus handling is then up to that script.

#### Modal - class toggle

HTML:

```html
<button class="oc-btn oc-btn--outline" onclick="document.getElementById('demo-modal-class').classList.add('is-open')">Open (class toggle)</button>

<div class="oc-modal" id="demo-modal-class">
  <div class="oc-modal-overlay" onclick="this.parentElement.classList.remove('is-open')"></div>
  <div class="oc-modal-content oc-modal-content--sm">
    <div class="oc-modal-header">
      <h3 class="oc-modal-title">Confirm</h3>
      <p class="oc-modal-description">Opened by adding <code>.is-open</code>.</p>
    </div>
    <div class="oc-modal-footer">
      <button class="oc-btn" onclick="this.closest('.oc-modal').classList.remove('is-open')">Close</button>
    </div>
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { Button, Modal, ModalClose } from "@birdycom/omniaui-react";

export function Example() {
  // In React the open state lives in your component: Modal opens the native <dialog> for you,
  // so you never toggle .is-open yourself (that class is for markup without a <dialog>).
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Open (class toggle)</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        size="sm"
        title="Confirm"
        description={<>Opened by adding <code>.is-open</code>.</>}
        footer={<ModalClose>Close</ModalClose>}
      />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcButton, OcModal } from "@birdycom/omniaui-vue";

// The open state lives in your component: OcModal opens the native <dialog> for you,
// so you never toggle .is-open yourself (that class is for markup without a <dialog>).
const open = ref(false);
</script>

<template>
  <OcButton variant="outline" @click="open = true">Open (class toggle)</OcButton>
  <OcModal v-model:open="open" size="sm" title="Confirm" description="Opened by adding .is-open.">
    <template #footer="{ close }">
      <OcButton @click="close">Close</OcButton>
    </template>
  </OcModal>
</template>
```

Blade:

```blade
{{-- <x-oc::modal> is a native <dialog>: the trigger opens it with invoker commands, no class toggling or script --}}
<x-oc::modal id="demo-modal-class" size="sm" title="Confirm" description="Opened by adding .is-open.">
    <x-slot:trigger><x-oc::button variant="outline" command="show-modal" commandfor="demo-modal-class">Open (class toggle)</x-oc::button></x-slot:trigger>
    <x-slot:footer>
        <x-oc::button command="close" commandfor="demo-modal-class">Close</x-oc::button>
    </x-slot:footer>
</x-oc::modal>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class ConfirmNotice extends Component
{
    use WithOcModal;

    public function render()
    {
        return view('livewire.confirm-notice');
    }
}

{{-- resources/views/livewire/confirm-notice.blade.php --}}
<div>
    <x-oc::button variant="outline" wire:click="openOcModal('confirm')">Open (class toggle)</x-oc::button>
    {{-- the open state lives on the server (WithOcModal): no class toggling in the browser --}}
    <x-oc::wire.modal name="confirm" size="sm" title="Confirm" description="Opened by adding .is-open.">
        <x-slot:footer>
            <x-oc::button wire:click="closeOcModal('confirm')">Close</x-oc::button>
        </x-slot:footer>
    </x-oc::wire.modal>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" onclick="document.getElementById('demo-modal-class').classList.add('is-open')">Open (class toggle)</button>

    <div class="oc-modal" id="demo-modal-class">
      <div class="oc-modal-overlay" onclick="this.parentElement.classList.remove('is-open')"></div>
      <div class="oc-modal-content oc-modal-content--sm">
        <div class="oc-modal-header">
          <h3 class="oc-modal-title">Confirm</h3>
          <p class="oc-modal-description">Opened by adding <code>.is-open</code>.</p>
        </div>
        <div class="oc-modal-footer">
          <button class="oc-btn" onclick="this.closest('.oc-modal').classList.remove('is-open')">Close</button>
        </div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `dialog.oc-modal` | The modal. `closedby="any"` closes it on a click outside or Esc. |
| `command="show-modal"` / `command="close"` + `commandfor` | Open and close buttons, no script needed. |
| `.oc-modal-content` | The panel. Sizes: `--sm`, `--lg`, `--xl`, `--full`. |
| `.oc-modal-header`, `.oc-modal-title`, `.oc-modal-description` | Title and intro. |
| `.oc-modal-body` | Scrollable middle part. |
| `.oc-modal-footer` | Actions, aligned to the end. |
| `.oc-modal-close` | The × button in the corner. `.oc-close--round`: a circle. |
| React `closeButton`, `closeLabel`, `closeRound`, `closeClassName` | The close button of `Modal` and `AlertDialog` (shown with any of the options), round, with an own class; `Sheet` and `ConfirmDialog` always have one and take `closeRound` / `closeClassName`. Vue: `close-button`, `close-label`, `close-round`, `close-class`; Blade: `close-button`, `close` (label), `close-round`, `close-class`. |
| `.oc-modal-content--scroll` | Header and footer stay in place, only `.oc-modal-body` scrolls (0.17.0, `parts/app-compound-overlays.css`). |
| React `Dialog`, `DialogTrigger`, `DialogContent` / `DialogScrollContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogClose` | Compound dialog (0.17.0): `open` / `defaultOpen` / `onOpenChange` on the root, `asChild` on trigger and close, `size`, `scroll`, `closeButton` (default on), `closeRound` on the content. Vue: `OcDialog` (`v-model:open`) and the same parts. Blade: `<x-oc::dialog id>` with `.trigger`, `.content`, `.header`, `.title`, `.description`, `.body`, `.footer`, `.close`; `model` ties the open state to a Livewire property. |
| Overlays inside | 0.18.0: a combobox list (`portal`), dropdown, popover and tooltip inside an open modal dialog stay clickable: the combobox list is a manual popover in the top layer instead of a list in the inert `document.body`. See [combobox in a dialog](./combobox.md#in-dialog). |
| `div.oc-modal.is-open` + `.oc-modal-overlay` | Class-toggle variant for existing scripts. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Modal } from "@birdycom/omniaui-react";
<Modal />
<!-- Vue -->
import { OcModal } from "@birdycom/omniaui-vue";
<OcModal />
<!-- Laravel Blade -->
<x-oc::modal />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/modal.json` (also in the npm package).

### React

#### `<Modal>`

`<dialog class="oc-modal">`. The `open` prop is synced to showModal() / close() in an effect; Escape and backdrop clicks are reported through `onOpenChange(false)`.

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Heading (`oc-modal-title`). |
| `description` | `ReactNode` | Muted text under the title (`oc-modal-description`). |
| `footer` | `ReactNode` | Button row (`oc-modal-footer`). Use `<ModalClose>` for buttons that close the dialog. |
| `size` | `ModalSize` |  |
| `closeOnBackdrop` | `boolean` | Close when the backdrop is clicked (native `closedby="any"`). Default true. |
| `closeButton` | `boolean` | A close button (×) in the corner; on by itself when `closeRound` or `closeClassName` is set. |
| `closeLabel` | `string` | Accessible name of the close button (default "Close"). |
| `closeRound` | `boolean` | Round close button (`oc-close--round`). |
| `closeClassName` | `string` | Extra class on the close button. |

Also accepts the attributes of `Omit<DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose">, DialogState`.

### Vue

#### `<OcDialog>`

Root of the compound dialog (0.17.0): holds the open state (v-model:open, or default-open) for OcDialogTrigger, OcDialogContent, OcDialogTitle, OcDialogDescription and OcDialogClose. Renders no markup of its own. Default slot (scoped: { open, close }). 0.19.0: open-change (open, details) reports why the dialog opened or closed.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean \| undefined` | `undefined` |

| Event | Arguments |
| --- | --- |
| `open-change` | open: boolean, details: OpenChangeDetails |

| Slot |
| --- |
| `default` |

#### `<OcDialogBody>`

Body of the compound OcDialog (0.17.0): the part between header and footer that scrolls. Classes: .oc-modal-body

| Slot |
| --- |
| `default` |

#### `<OcDialogClose>`

Closes the compound OcDialog (0.17.0): an OcButton (variant, default 'outline'), or with as-child the only element in the default slot gets the click. Classes: .oc-btn

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'ghost' \| 'link' \| 'destructive' \| 'success'` | `'outline'` |  |
| `asChild` | `boolean` | — | Merge the close behaviour into the only slot element instead of rendering a button. |

| Slot |
| --- |
| `default` |

#### `<OcDialogContent>`

The <dialog class="oc-modal"> of the compound OcDialog (0.17.0), opened with showModal() from the OcDialog state; Esc, backdrop and the × button close it. size: sm | md | lg | xl | full. scroll: header and footer stay, OcDialogBody scrolls. close-button (default true), close-label, close-round. Classes: .oc-modal, .oc-modal-content(--size, --scroll), .oc-modal-close

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` |  |
| `closedby` | `'any' \| 'closerequest' \| 'none'` | `'any'` |  |
| `closeButton` | `boolean` | `true` |  |
| `closeLabel` | `string` | `'Close'` |  |
| `closeRound` | `boolean` | — |  |
| `scroll` | `boolean` | — |  |
| `contentClass` | `string` | — | Class of the inner .oc-modal-content (class goes to the <dialog>). |

| Slot |
| --- |
| `default` |

#### `<OcDialogDescription>`

Description of the compound OcDialog (0.17.0), the accessible description of the dialog. Classes: .oc-modal-description

| Slot |
| --- |
| `default` |

#### `<OcDialogFooter>`

Button row of the compound OcDialog (0.17.0). Classes: .oc-modal-footer

| Slot |
| --- |
| `default` |

#### `<OcDialogHeader>`

Header of the compound OcDialog (0.17.0): wraps OcDialogTitle and OcDialogDescription. Classes: .oc-modal-header

| Slot |
| --- |
| `default` |

#### `<OcDialogTitle>`

Title of the compound OcDialog (0.17.0), the accessible name of the dialog. Classes: .oc-modal-title

| Slot |
| --- |
| `default` |

#### `<OcDialogTrigger>`

Opens the compound OcDialog (0.17.0): an OcButton (variant, default 'default'), or with as-child the only element in the default slot gets the click and the aria attributes. Classes: .oc-btn

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'ghost' \| 'link' \| 'destructive' \| 'success'` | `'default'` |  |
| `asChild` | `boolean` | — | Merge the trigger into the only slot element instead of rendering a button. |

| Slot |
| --- |
| `default` |

#### `<OcModal>`

Modal on a native <dialog> opened with showModal(). v-model:open controls it; Esc / backdrop / close() update the model. Slots: header (replaces title + description), default (body), footer (scoped: { close }). Classes: .oc-modal, .oc-modal-content(--sm/--lg/--xl/--full), -header, -title, -description, -body, -footer, -close. close-button / close-round / close-class: the × in the corner (round, own class). 0.19.0: open-change (open, details) reports why the dialog opened or closed (reason: open/close/escape/backdrop).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` |  |
| `closedby` | `'any' \| 'closerequest' \| 'none'` | `'any'` |  |
| `closeButton` | `boolean` | — | A close button (×) in the corner; also shown when closeRound or close-class is set. |
| `closeLabel` | `string` | `'Close'` |  |
| `closeRound` | `boolean` | — | Round close button (.oc-close--round). |
| `closeClass` | `string` | — | Extra class on the close button. |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Event | Arguments |
| --- | --- |
| `open-change` | open: boolean, details: OpenChangeDetails |

| Slot |
| --- |
| `header` |
| `default` |
| `footer` |

### Blade

#### `<x-oc::dialog>`

| Prop | Default |
| --- | --- |
| `id` | `'oc-dialog'` |
| `model` | `null` |

#### `<x-oc::dialog.body>`

#### `<x-oc::dialog.close>`

| Prop | Default |
| --- | --- |
| `variant` | `'outline'` |
| `size` | `null` |
| `id` | `'oc-dialog'` |

#### `<x-oc::dialog.content>`

| Prop | Default |
| --- | --- |
| `size` | `null` |
| `closedby` | `'any'` |
| `closeButton` | `true` |
| `close` | `'Close'` |
| `closeRound` | `false` |
| `scroll` | `false` |
| `id` | `'oc-dialog'` |
| `model` | `null` |

#### `<x-oc::dialog.description>`

| Prop | Default |
| --- | --- |
| `id` | `'oc-dialog'` |

#### `<x-oc::dialog.footer>`

#### `<x-oc::dialog.header>`

#### `<x-oc::dialog.title>`

| Prop | Default |
| --- | --- |
| `id` | `'oc-dialog'` |

#### `<x-oc::dialog.trigger>`

| Prop | Default |
| --- | --- |
| `variant` | `'default'` |
| `size` | `null` |
| `id` | `'oc-dialog'` |
| `model` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/modal.html` | Copy-paste markup |
| `packages/react/src/components/Modal.tsx` / `packages/vue/src/components/OcModal.vue` | Wrappers |
| `resources/views/components/modal.blade.php` | Laravel: `<x-oc::modal>` |
