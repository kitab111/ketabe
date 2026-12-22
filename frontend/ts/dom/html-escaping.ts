const htmlEscapeMap: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

export function escapeHtmlText(rawValue: unknown): string {
  return String(rawValue ?? '').replace(/[&<>"']/g, (character) => htmlEscapeMap[character] ?? character);
}

export function serializeDataAttributes(dataAttributes?: Record<string, string>): string {
  if (!dataAttributes) {
    return '';
  }

  return Object.entries(dataAttributes)
    .map(([attributeName, attributeValue]) => `data-${escapeHtmlText(attributeName)}="${escapeHtmlText(attributeValue)}"`)
    .join(' ');
}
