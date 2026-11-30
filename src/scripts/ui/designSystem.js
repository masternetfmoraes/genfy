export const UI = {
  font: 'font-sans',

  card: 'bg-[var(--genfy-surface)] border border-[var(--genfy-border)] rounded-xl shadow-[var(--genfy-shadow)] transition-colors duration-150',
  surface: 'bg-[var(--genfy-surface)]',
  elevated: 'bg-[var(--genfy-elevated)]',
  pageBg: 'bg-[var(--genfy-bg)]',
  border: 'border-[var(--genfy-border)]',
  divider: 'border-[var(--genfy-border-soft)]',

  text: 'text-[var(--genfy-text-body)]',
  textStrong: 'text-[var(--genfy-text)] font-semibold',
  textBody: 'text-[var(--genfy-text-body)]',
  muted: 'text-[var(--genfy-muted)]',
  textXS: 'text-xs text-[var(--genfy-muted)]',

  primary: 'text-[var(--genfy-primary)]',
  primaryBg: 'bg-[var(--genfy-primary)]',
  primaryBgHover: 'hover:bg-[var(--genfy-primary-hover)]',
  success: 'text-[var(--genfy-success)]',
  warning: 'text-[var(--genfy-warning)]',
  danger: 'text-[var(--genfy-danger)]',

  buttonBase: 'inline-flex items-center justify-center gap-2 h-9 rounded-lg text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--genfy-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--genfy-surface)] disabled:opacity-50 disabled:cursor-not-allowed',
  buttonPrimary: 'bg-[var(--genfy-primary)] hover:bg-[var(--genfy-primary-hover)] text-[var(--genfy-on-primary)] px-4',
  buttonDanger: 'bg-[var(--genfy-danger)] hover:opacity-90 text-white px-4',
  buttonSecondary: 'bg-[var(--genfy-elevated)] hover:bg-[var(--genfy-border-soft)] text-[var(--genfy-text-body)] px-3',
  buttonGhost: 'border border-[var(--genfy-border)] bg-[var(--genfy-surface)] text-[var(--genfy-text-body)] hover:bg-[var(--genfy-elevated)] px-3.5',
  buttonPill: 'h-7 px-3 text-xs font-medium rounded-md transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--genfy-primary)]',
  buttonPillActive: 'bg-[var(--genfy-primary)] text-[var(--genfy-on-primary)]',
  buttonPillIdle: 'text-[var(--genfy-muted)] hover:text-[var(--genfy-text)]',

  input: 'h-10 w-full rounded-lg border border-[var(--genfy-border)] bg-[var(--genfy-surface)] px-3 text-sm text-[var(--genfy-text)] placeholder:text-[var(--genfy-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--genfy-primary-soft)] focus:border-[var(--genfy-primary)] transition-colors',

  badgeBase: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border',
  badgePriorityHigh: 'bg-[var(--genfy-danger-soft)] text-[var(--genfy-danger)] border-transparent',
  badgePriorityMedium: 'bg-[var(--genfy-warning-soft)] text-[var(--genfy-warning)] border-transparent',
  badgePriorityLow: 'bg-[var(--genfy-elevated)] text-[var(--genfy-muted)] border-transparent',
  badgeStatusActive: 'bg-[var(--genfy-success-soft)] text-[var(--genfy-success)] border-transparent',
  badgeStatusPlanning: 'bg-[var(--genfy-primary-soft)] text-[var(--genfy-primary)] border-transparent',
  badgeStatusCompleted: 'bg-[var(--genfy-elevated)] text-[var(--genfy-muted)] border-transparent',
  badgeStatusOnHold: 'bg-[var(--genfy-warning-soft)] text-[var(--genfy-warning)] border-transparent',
  badgeCalc: 'bg-[var(--genfy-primary-soft)] text-[var(--genfy-primary)] border-transparent',
  badgeAbove: 'bg-[var(--genfy-success-soft)] text-[var(--genfy-success)] border-transparent',
  badgeBelow: 'bg-[var(--genfy-danger-soft)] text-[var(--genfy-danger)] border-transparent',
  badgeAverage: 'bg-[var(--genfy-elevated)] text-[var(--genfy-muted)] border-transparent',

  progressTrack: 'h-1.5 w-full bg-[var(--genfy-elevated)] rounded-full overflow-hidden',
  progressFill: 'h-full bg-[var(--genfy-primary)] rounded-full transition-all duration-500 ease-out',

  avatar: 'flex items-center justify-center rounded-full bg-[var(--genfy-elevated)] text-[var(--genfy-text-body)] font-semibold text-xs border border-[var(--genfy-border)]',
  avatarGroup: 'flex -space-x-2',

  navActive: 'bg-[var(--genfy-primary-soft)] text-[var(--genfy-primary)] font-medium',
  navIdle: 'text-[var(--genfy-text-body)] hover:bg-[var(--genfy-elevated)] hover:text-[var(--genfy-text)]',

  section: 'space-y-4 pt-2',
  sectionTitle: 'text-lg font-semibold tracking-tight text-[var(--genfy-text)]',
  sectionSubtitle: 'text-sm text-[var(--genfy-muted)] mt-1',
  pageTitle: 'text-2xl font-semibold tracking-tight text-[var(--genfy-text)]',
  pageSubtitle: 'text-sm text-[var(--genfy-muted)] mt-1',
  eyebrow: 'text-xs font-semibold uppercase tracking-[0.12em] text-[var(--genfy-muted)]',
  groupTitle: 'text-sm font-semibold text-[var(--genfy-text)]',
  label: 'text-xs font-medium text-[var(--genfy-text-body)] block mb-1.5',
  helper: 'text-xs text-[var(--genfy-muted)] leading-relaxed',
  panel: 'rounded-lg border border-[var(--genfy-border-soft)] bg-[var(--genfy-elevated)] p-4',
  metricValue: 'text-2xl font-semibold tracking-tight text-[var(--genfy-text)]',
  segmented: 'flex flex-wrap items-center gap-1 rounded-lg border border-[var(--genfy-border)] bg-[var(--genfy-surface)] p-0.5',
  alertError: 'border border-[var(--genfy-border)] bg-[var(--genfy-danger-soft)] text-[var(--genfy-danger)]',
  alertSuccess: 'border border-[var(--genfy-border)] bg-[var(--genfy-success-soft)] text-[var(--genfy-success)]',
  alertWarning: 'border border-[var(--genfy-border)] bg-[var(--genfy-warning-soft)] text-[var(--genfy-warning)]',
  alertInfo: 'border border-[var(--genfy-border)] bg-[var(--genfy-elevated)] text-[var(--genfy-text-body)]'
};

export function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}

export function performanceBadgeClass(key) {
  if (key === 'above') return UI.badgeAbove;
  if (key === 'below') return UI.badgeBelow;
  return UI.badgeAverage;
}

export function priorityBadgeClass(level) {
  const l = level?.toLowerCase();
  if (l === 'high' || l === 'alta') return UI.badgePriorityHigh;
  if (l === 'medium' || l === 'media' || l === 'média') return UI.badgePriorityMedium;
  return UI.badgePriorityLow;
}

export function statusBadgeClass(status) {
  const s = status?.toLowerCase().replace(/\s+/g, '');
  if (s === 'active' || s === 'ativo') return UI.badgeStatusActive;
  if (s === 'planning' || s === 'planejamento') return UI.badgeStatusPlanning;
  if (s === 'completed' || s === 'concluído') return UI.badgeStatusCompleted;
  if (s === 'onhold' || s === 'pausado') return UI.badgeStatusOnHold;
  return UI.badgeStatusCompleted;
}

export const CALC_BADGE_TITLE = 'Este valor não vem diretamente do YouTube — foi calculado pelo GENFY a partir dos dados disponíveis.';
export const CALC_BADGE_HTML = `<span class="${cx(UI.badgeBase, UI.badgeCalc)}" title="${CALC_BADGE_TITLE}">Calculado pelo GENFY</span>`;
