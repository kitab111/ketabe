export function openModalById(modalId: string): void {
  document.getElementById(modalId)?.classList.add('show');
}

export function closeModalById(modalId: string): void {
  document.getElementById(modalId)?.classList.remove('show');
}
