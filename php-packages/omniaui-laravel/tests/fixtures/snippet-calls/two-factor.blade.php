<x-oc::block.two-factor>
<x-slot:qr>
QR code
</x-slot:qr>
<x-slot:key>
      <div class="oc-copy-field"><input class="oc-copy-field-value" type="text" readonly value="JBSWY3DPEHPK3PXP" aria-label="Setup key"><button class="oc-copy-field-button" type="button">Copy</button></div>
</x-slot:key>
<x-slot:code>
    <div class="oc-field">
      <label class="oc-field-label" for="oc-twofactor-code">Authentication code</label>
      <input class="oc-otp" id="oc-twofactor-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" style="--oc-otp-length: 6">
    </div>
</x-slot:code>
<x-slot:recovery>
    <div class="oc-recovery-codes">
      <h3 class="oc-recovery-codes-title">Recovery codes</h3>
      <p class="oc-recovery-codes-warning">Store these codes somewhere safe. Each code works once.</p>
      <ul class="oc-recovery-codes-list"><li>4F8K-92QA</li><li>M3ZP-71LD</li><li>7TQX-0BNE</li><li>C8WV-5YHR</li></ul>
      <div class="oc-recovery-codes-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Copy all</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Download .txt</button></div>
    </div>
</x-slot:recovery>
</x-oc::block.two-factor>
