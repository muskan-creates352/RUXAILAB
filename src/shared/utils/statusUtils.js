/**
 * Status utilities for consistent status handling across components
 * Centralized status color, icon, and text functions to eliminate duplication
 */

/**
 * Single source of truth for status configurations
 */
const STATUS_DEFINITIONS = {
  // Success states
  active: { color: 'success', icon: 'mdi-play-circle', text: 'Active' },
  completed: { color: 'success', icon: 'mdi-check-circle', text: 'Completed' },
  finished: { color: 'success', icon: 'mdi-check-circle', text: 'Finished' },
  success: { color: 'success', icon: 'mdi-check-circle', text: 'Success' },
  pass: { color: 'success', icon: 'mdi-check-circle', text: 'Pass' },
  accepted: { color: 'success', icon: 'mdi-check-circle', text: 'Accepted' },
  submitted: { color: 'success', icon: 'mdi-check-circle', text: 'Submitted' },
  open: { color: 'success', icon: 'mdi-play-circle', text: 'Open' },
  done: { color: 'success', icon: 'mdi-check-circle', text: 'Done' },

  // Error states
  inactive: { color: 'error', icon: 'mdi-pause-circle', text: 'Inactive' },
  failed: { color: 'error', icon: 'mdi-close-circle', text: 'Failed' },
  error: { color: 'error', icon: 'mdi-alert-circle', text: 'Error' },
  fail: { color: 'error', icon: 'mdi-close-circle', text: 'Fail' },
  rejected: { color: 'error', icon: 'mdi-close-circle', text: 'Rejected' },
  expired: { color: 'error', icon: 'mdi-clock-alert', text: 'Expired' },
  cancelled: { color: 'error', icon: 'mdi-close-circle', text: 'Cancelled' },
  canceled: { color: 'error', icon: 'mdi-close-circle', text: 'Canceled' },

  // Warning states
  pending: { color: 'warning', icon: 'mdi-clock-outline', text: 'Pending' },
  'in-progress': { color: 'warning', icon: 'mdi-progress-clock', text: 'In Progress' },
  warning: { color: 'warning', icon: 'mdi-alert', text: 'Warning' },
  invited: { color: 'warning', icon: 'mdi-email-outline', text: 'Invited' },
  'not-active': { color: 'warning', icon: 'mdi-pause-circle', text: 'Not Active' },
  processing: { color: 'warning', icon: 'mdi-progress-clock', text: 'Processing' },
  queued: { color: 'warning', icon: 'mdi-clock-outline', text: 'Queued' },
  waiting: { color: 'warning', icon: 'mdi-clock-outline', text: 'Waiting' },

  // Info states
  info: { color: 'info', icon: 'mdi-information', text: 'Info' },
  draft: { color: 'info', icon: 'mdi-file-document-outline', text: 'Draft' },
  upcoming: { color: 'info', icon: 'mdi-calendar-clock', text: 'Upcoming' },
  ended: { color: 'info', icon: 'mdi-check-circle', text: 'Ended' },
  closed: { color: 'info', icon: 'mdi-close-circle', text: 'Closed' },
}

/**
 * Normalize status string for consistent dictionary lookups
 * Handles whitespace, case-insensitivity, and snake_case / kebab-case differences
 * @param {*} status - Raw status value
 * @returns {string} Normalized status key
 */
const normalizeStatusKey = (status) => {
  if (status === null || status === undefined) return ''
  return String(status)
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, '-')
}

/**
 * Get color for status values
 * @param {string|boolean} status - Status value
 * @returns {string} Vuetify color name
 */
export const getStatusColor = (status) => {
  if (status === true) return 'success'
  if (status === false) return 'error'
  if (status === null || status === undefined) return 'grey'

  const statusKey = normalizeStatusKey(status)
  return STATUS_DEFINITIONS[statusKey]?.color || 'grey'
}

/**
 * Get icon for status values
 * @param {string|boolean} status - Status value
 * @returns {string} Material Design Icon name
 */
export const getStatusIcon = (status) => {
  if (status === true) return 'mdi-check-circle'
  if (status === false) return 'mdi-close-circle'
  if (status === null || status === undefined) return 'mdi-help-circle'

  const statusKey = normalizeStatusKey(status)
  return STATUS_DEFINITIONS[statusKey]?.icon || 'mdi-help-circle'
}

/**
 * Get text representation for status values
 * @param {string|boolean} status - Status value
 * @returns {string} Human readable status text
 */
export const getStatusText = (status) => {
  if (status === true) return 'Accepted'
  if (status === false) return 'Pending'
  if (status === null || status === undefined) return 'Pending'

  const trimmed = typeof status === 'string' ? status.trim() : String(status).trim()
  if (!trimmed) return 'Pending'

  const statusKey = normalizeStatusKey(trimmed)
  return STATUS_DEFINITIONS[statusKey]?.text || trimmed
}
