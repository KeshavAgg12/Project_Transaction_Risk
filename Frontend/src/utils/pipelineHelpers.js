// The pipeline stores success / warning / failed. The UI uses friendlier labels
// and reuses the status colors defined in styles/status.css.
const STATUSES = {
  success: { label: 'Healthy', css: 'Healthy' },
  warning: { label: 'Warning', css: 'Warning' },
  failed: { label: 'Failed', css: 'Error' },
}

export const describeStatus = (status) => STATUSES[status] ?? { label: status, css: 'Processing' }
