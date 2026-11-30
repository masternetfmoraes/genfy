import { t } from '../core/i18n.js';
import { escapeHtml } from '../core/format.js';
import { UI, cx } from '../ui/designSystem.js';
import { icon } from '../ui/icons.js';

const YOUTUBE_NAV = [
  { id: 'techAnalysis', key: 'nav.techAnalysis', icon: 'tech' },
  { id: 'viral', key: 'nav.viral', icon: 'trending' },
  { id: 'comparisons', key: 'nav.comparisons', icon: 'compare' },
  { id: 'audience', key: 'nav.audience', icon: 'audience' },
  { id: 'times', key: 'nav.times', icon: 'clock' },
  { id: 'trends', key: 'nav.trends', icon: 'timeline' },
  { id: 'insights', key: 'nav.insights', icon: 'insights' },
  { id: 'schedule', key: 'nav.schedule', icon: 'calendar' }
];

const YOUTUBE_IDS = new Set(YOUTUBE_NAV.map((item) => item.id));

export function renderSidebar(container, {
  activeSection = 'overview',
  theme = 'system',
  themeLabel = {},
  isConnected = false,
  onNavigate = () => {},
  onToggleTheme = () => {},
  onSignOut = () => {},
  onSignIn = () => {}
} = {}) {
  if (!container) return;

  const navBtn = (item) => {
    const label = t(item.key);
    const active = activeSection === item.id;
    return `
      <li>
        <button type="button" data-section="${item.id}"
          class="genfy-nav-btn genfy-sidebar-row w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--genfy-primary)] ${active ? UI.navActive : UI.navIdle}"
          title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}" ${active ? 'aria-current="page"' : ''}>
          <span class="w-5 flex-shrink-0 ${active ? UI.primary : ''}">${icon(item.icon)}</span>
          <span class="genfy-sidebar-label truncate">${escapeHtml(label)}</span>
        </button>
      </li>
    `;
  };

  const youtubeOpen = isConnected || YOUTUBE_IDS.has(activeSection);
  const youtubeSubmenu = isConnected
    ? `<ul class="space-y-0.5 mt-1">${YOUTUBE_NAV.map(navBtn).join('')}</ul>`
    : `
        <div class="genfy-sidebar-connect mt-2 rounded-lg border border-[var(--genfy-border)] bg-[var(--genfy-elevated)] p-3 space-y-2.5">
          <p class="genfy-sidebar-connect-text text-xs ${UI.muted} leading-relaxed">${t('sidebar.connectPrompt')}</p>
          <button id="btn-sidebar-signin" type="button"
            class="${cx(UI.buttonBase, UI.buttonPrimary)} w-full h-8 text-xs">
            ${icon('youtube', 'w-4 h-4')}
            <span class="genfy-sidebar-label">${t('sidebar.signIn')}</span>
          </button>
        </div>
      `;

  const groupTitle = (label) => `<p class="genfy-sidebar-section-title text-xs font-semibold uppercase tracking-[0.12em] ${UI.muted} px-3 mb-2">${label}</p>`;

  container.innerHTML = `
    <div class="flex flex-col h-full min-h-0 bg-[var(--genfy-sidebar)]">
      <div class="genfy-sidebar-head flex items-center gap-3 px-4 h-16 border-b border-[var(--genfy-border-soft)] flex-shrink-0">
        <div class="w-9 h-9 rounded-lg bg-[var(--genfy-primary)] text-[var(--genfy-on-primary)] flex items-center justify-center flex-shrink-0">
          ${icon('spark', 'w-5 h-5')}
        </div>
        <div class="genfy-sidebar-brand-text min-w-0 flex-1">
          <div class="text-base font-semibold tracking-tight ${UI.primary}">${t('app.name')}</div>
          <p class="text-xs ${UI.muted} truncate">${t('app.tagline')}</p>
        </div>
        <button type="button" id="btn-sidebar-collapse" title="Recolher ou expandir navegação"
          aria-label="Recolher ou expandir navegação"
          class="hidden md:inline-flex w-8 h-8 items-center justify-center rounded-lg ${UI.navIdle} focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--genfy-primary)]">
          ${icon('collapse', 'w-4 h-4')}
        </button>
      </div>

      <nav class="genfy-sidebar-nav flex-1 min-h-0 overflow-y-auto py-4 px-3 space-y-5" aria-label="${t('nav.menu')}">
        <div>
          ${groupTitle('Início')}
          <ul class="space-y-0.5">
            ${navBtn({ id: 'overview', key: 'nav.mainDashboard', icon: 'dashboard' })}
          </ul>
        </div>

        <div>
          ${groupTitle('YouTube')}
          <details class="genfy-youtube-details" ${youtubeOpen ? 'open' : ''}>
            <summary class="genfy-sidebar-row flex items-center gap-3 rounded-lg px-3 py-2 text-sm cursor-pointer select-none ${UI.navIdle}">
              <span class="w-5 flex-shrink-0 ${UI.primary}">${icon('youtube')}</span>
              <span class="genfy-sidebar-label flex-1 font-medium">YouTube</span>
              <span class="genfy-chevron ${UI.muted}">${icon('chevron', 'w-4 h-4')}</span>
            </summary>
            <div class="genfy-sidebar-submenu ml-4 mt-1 pl-3 border-l border-[var(--genfy-border-soft)]">
              ${youtubeSubmenu}
            </div>
          </details>
        </div>

        <div>
          ${groupTitle('Instagram')}
          <div class="genfy-sidebar-row flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${UI.muted} opacity-70 cursor-not-allowed"
               aria-disabled="true" title="${t('nav.comingSoon')}">
            <span class="w-5 flex-shrink-0">${icon('instagram')}</span>
            <span class="genfy-sidebar-label truncate">${t('nav.instagram')}</span>
            <span class="genfy-sidebar-label ml-auto text-[10px] rounded-full bg-[var(--genfy-elevated)] px-1.5 py-0.5">${t('nav.comingSoon')}</span>
          </div>
        </div>

        <div>
          ${groupTitle('Configurações')}
          <ul class="space-y-0.5">
            ${navBtn({ id: 'settings', key: 'nav.settings', icon: 'settings' })}
          </ul>
        </div>
      </nav>

      <div class="flex-shrink-0 border-t border-[var(--genfy-border-soft)] px-3 py-3 space-y-1.5">
        <div class="genfy-sidebar-row flex items-center gap-2 px-2 text-xs">
          <span class="w-2 h-2 rounded-full flex-shrink-0 ${isConnected ? 'bg-[var(--genfy-success)]' : 'bg-[var(--genfy-muted)]'}" aria-hidden="true"></span>
          <span class="genfy-sidebar-footer-text ${UI.muted} truncate">${isConnected ? t('sidebar.connected') : t('sidebar.disconnected')}</span>
        </div>

        <button type="button" id="btn-theme" title="${t('sidebar.theme', { theme: themeLabel[theme] || theme })}"
          aria-label="${t('sidebar.theme', { theme: themeLabel[theme] || theme })}"
          class="genfy-nav-btn genfy-sidebar-row w-full flex items-center gap-3 rounded-lg px-3 py-2 text-xs ${UI.navIdle} focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--genfy-primary)]">
          <span class="w-5 flex-shrink-0">${icon('theme')}</span>
          <span class="genfy-sidebar-footer-text">${t('sidebar.theme', { theme: themeLabel[theme] || theme })}</span>
        </button>

        <button type="button" data-section="settings" title="Conta"
          aria-label="Conta"
          class="genfy-nav-btn genfy-sidebar-row w-full flex items-center gap-3 rounded-lg px-3 py-2 text-xs ${UI.navIdle} focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--genfy-primary)]">
          <span class="w-5 flex-shrink-0">${icon('account')}</span>
          <span class="genfy-sidebar-footer-text">Conta</span>
        </button>

        ${isConnected ? `
          <button type="button" id="btn-sidebar-signout" title="${t('sidebar.signOut')}" aria-label="${t('sidebar.signOut')}"
            class="genfy-nav-btn genfy-sidebar-row w-full flex items-center gap-3 rounded-lg px-3 py-2 text-xs ${UI.navIdle} hover:text-[var(--genfy-danger)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--genfy-primary)]">
            <span class="w-5 flex-shrink-0">${icon('logout')}</span>
            <span class="genfy-sidebar-footer-text">${t('sidebar.signOut')}</span>
          </button>
        ` : ''}
      </div>
    </div>
  `;

  container.querySelectorAll('.genfy-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      onNavigate(btn.dataset.section);
    });
  });

  const collapseBtn = container.querySelector('#btn-sidebar-collapse');
  if (collapseBtn) {
    collapseBtn.setAttribute('aria-pressed', String(container.classList.contains('genfy-sidebar-collapsed')));
    collapseBtn.addEventListener('click', () => {
      const collapsed = container.classList.toggle('genfy-sidebar-collapsed');
      collapseBtn.setAttribute('aria-pressed', String(collapsed));
    });
  }

  const themeBtn = container.querySelector('#btn-theme');
  if (themeBtn) themeBtn.addEventListener('click', onToggleTheme);

  const signOutBtn = container.querySelector('#btn-sidebar-signout');
  if (signOutBtn) signOutBtn.addEventListener('click', onSignOut);

  const signInBtn = container.querySelector('#btn-sidebar-signin');
  if (signInBtn) signInBtn.addEventListener('click', onSignIn);
}
