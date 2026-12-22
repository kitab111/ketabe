import type { FormFieldOption, FormFieldProps } from '@types-app/component';
import { escapeHtmlText } from '@app/dom/html-escaping';

function renderSelectOptions(options: FormFieldOption[]): string {
  return options
    .map(
      (option) =>
        `<option value="${escapeHtmlText(option.value)}">${escapeHtmlText(option.label)}</option>`
    )
    .join('');
}

function renderFieldControl(props: FormFieldProps): string {
  const escapedName = escapeHtmlText(props.name);
  const requiredAttribute = props.isRequired ? 'required' : '';
  const placeholderAttribute = props.placeholder
    ? `placeholder="${escapeHtmlText(props.placeholder)}"`
    : '';

  if (props.elementType === 'textarea') {
    return `<textarea name="${escapedName}" ${placeholderAttribute} ${requiredAttribute}></textarea>`;
  }

  if (props.elementType === 'select') {
    return `<select name="${escapedName}" ${requiredAttribute}>${renderSelectOptions(props.options ?? [])}</select>`;
  }

  const inputType = escapeHtmlText(props.inputType ?? 'text');
  const acceptAttribute = props.accept ? `accept="${escapeHtmlText(props.accept)}"` : '';
  const minAttribute = props.min ? `min="${escapeHtmlText(props.min)}"` : '';
  const stepAttribute = props.step ? `step="${escapeHtmlText(props.step)}"` : '';

  return `<input type="${inputType}" name="${escapedName}" ${placeholderAttribute} ${requiredAttribute} ${acceptAttribute} ${minAttribute} ${stepAttribute}>`;
}

export function FormField(props: FormFieldProps): string {
  const wrapperClass = props.isFullWidth ? 'field full' : 'field';
  return `
    <div class="${wrapperClass}">
      <label>${escapeHtmlText(props.label)}</label>
      ${renderFieldControl(props)}
    </div>
  `;
}
