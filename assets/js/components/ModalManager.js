class ModalManager {
  static init() {
    document.getElementById('btnRedaksi')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.open('modalRedaksi');
    });

    document.getElementById('btnKontak')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.open('modalKontak');
    });

    window.addEventListener('click', (e) => {
      if (e.target.classList.contains('custom-modal')) {
        e.target.classList.remove('show');
      }
    });
  }

  static open(modalId) {
    document.getElementById(modalId)?.classList.add('show');
  }

  static close(modalId) {
    document.getElementById(modalId)?.classList.remove('show');
  }
}

window.closeModal = (modalId) => ModalManager.close(modalId);
