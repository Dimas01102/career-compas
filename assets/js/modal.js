const Modal = {
  overlay: null,

  ensure() {
    if (this.overlay) return this.overlay;
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal__head">
          <h3 id="modal-title"></h3>
          <button class="btn btn--ghost btn--icon" data-modal-close aria-label="Tutup dialog">
            <i data-lucide="x" class="icon"></i>
          </button>
        </div>
        <p class="modal__body-text text-small"></p>
        <div class="modal__actions">
          <button class="btn btn--secondary" data-modal-cancel>Batal</button>
          <button class="btn btn--danger" data-modal-confirm>Konfirmasi</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.close();
    });
    overlay.querySelector('[data-modal-close]').addEventListener('click', () => this.close());
    overlay.querySelector('[data-modal-cancel]').addEventListener('click', () => this.close());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) this.close();
    });
    this.overlay = overlay;
    refreshIcons();
    return overlay;
  },

  confirm({ title, body, confirmLabel = 'Konfirmasi', danger = true, onConfirm }) {
    const overlay = this.ensure();
    overlay.querySelector('#modal-title').textContent = title;
    overlay.querySelector('.modal__body-text').textContent = body;
    const confirmBtn = overlay.querySelector('[data-modal-confirm]');
    confirmBtn.textContent = confirmLabel;
    confirmBtn.className = `btn ${danger ? 'btn--danger' : 'btn--primary'}`;
    const handler = () => {
      onConfirm();
      this.close();
      confirmBtn.removeEventListener('click', handler);
    };
    confirmBtn.addEventListener('click', handler);
    overlay.classList.add('is-open');
  },

  close() {
    if (this.overlay) this.overlay.classList.remove('is-open');
  },
};
