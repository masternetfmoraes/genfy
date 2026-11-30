import { UI } from '../../../../ui/designSystem.js';
import { icon } from '../../../../ui/icons.js';
import { escapeHtml, formatNumber } from '../../../../core/format.js';
import {
  PUBLICATION_STATUS,
  PUBLICATION_STATUS_LABELS,
  PUBLICATION_PRIVACY_LABELS,
  VIDEO_UPLOAD_COST
} from '../../../../constants.js';

function badgeClass(status) {
  if (status === PUBLICATION_STATUS.PUBLISHED) return UI.badgeStatusActive;
  if (status === PUBLICATION_STATUS.SCHEDULED) return UI.badgeStatusOnHold;
  if (status === PUBLICATION_STATUS.UPLOADING) return UI.badgeStatusPlanning;
  if (status === PUBLICATION_STATUS.FAILED) return UI.badgePriorityHigh;
  return UI.badgeStatusCompleted;
}

function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function toLocalInput(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function renderQuota(quota) {
  if (!quota) {
    return `<div class="${UI.card} p-4 text-xs ${UI.muted}">Calculando cota diária...</div>`;
  }
  const pct = Math.max(0, Math.min(100, (quota.used / quota.limit) * 100));
  const maxUploads = Math.max(1, Math.floor(quota.limit / VIDEO_UPLOAD_COST));
  const tone = quota.remaining < VIDEO_UPLOAD_COST ? 'danger' : quota.used / quota.limit > 0.8 ? 'warning' : 'success';
  const fillColor = tone === 'danger' ? 'bg-[var(--genfy-danger)]' : tone === 'warning' ? 'bg-[var(--genfy-warning)]' : 'bg-[var(--genfy-success)]';

  return `
    <div class="${UI.card} p-4 cursor-default">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-start gap-3 min-w-0">
          <div class="w-8 h-8 rounded-lg bg-[var(--genfy-primary-soft)] ${UI.primary} flex items-center justify-center flex-shrink-0">
            ${icon('compare', 'w-4 h-4')}
          </div>
          <div class="min-w-0">
            <p class="text-sm font-semibold ${UI.textStrong}">Cota estimada da YouTube API</p>
            <p class="text-xs ${UI.muted} mt-0.5">${formatNumber(quota.used)} de ${formatNumber(quota.limit)} unidades • restam ~${quota.estimatedUploads} uploads hoje (máx. ~${maxUploads})</p>
          </div>
        </div>
        <span class="text-xs font-semibold ${UI[tone]}">${Math.round(pct)}% usada</span>
      </div>
      <div class="${UI.progressTrack} mt-3">
        <div class="h-full ${fillColor} rounded-full transition-all duration-500" style="width:${pct.toFixed(1)}%"></div>
      </div>
      <p class="text-xs ${UI.muted} mt-2">Estimativa local por navegador. A cota real é compartilhada pelo projeto do Google Cloud e reinicia à meia-noite no horário do Pacífico.</p>
    </div>
  `;
}

function renderPublication(item, { canPublish, editingId, busy }) {
  const status = item.status || PUBLICATION_STATUS.PRIVATE;
  const schedule = item.publishAt || item.scheduledAt;
  const isEditing = editingId === item.id;
  const canReschedule = canPublish && status === PUBLICATION_STATUS.SCHEDULED && !busy;
  const canCancel = canReschedule;
  const canDeleteRemote = canPublish && !busy && !item.remoteDeleted && status !== PUBLICATION_STATUS.SCHEDULED;
  const canRemoveLocal = !busy && [
    PUBLICATION_STATUS.CANCELED,
    PUBLICATION_STATUS.FAILED,
    PUBLICATION_STATUS.PRIVATE
  ].includes(status);

  return `
    <div class="rounded-lg border ${UI.border} bg-[var(--genfy-surface)] p-4 space-y-3">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold ${UI.textStrong} truncate">${escapeHtml(item.title || item.videoId)}</p>
          <p class="text-xs ${UI.muted} mt-0.5 font-mono break-all">${escapeHtml(item.videoId || '')}</p>
        </div>
        <span class="${UI.badgeBase} ${badgeClass(status)} whitespace-nowrap">${escapeHtml(PUBLICATION_STATUS_LABELS[status] || status)}</span>
      </div>

      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs ${UI.muted}">
        <span>${escapeHtml(PUBLICATION_PRIVACY_LABELS[item.privacyStatus] || item.privacyStatus || '—')}</span>
        <span>${schedule ? `Agendado: ${escapeHtml(formatDateTime(schedule))}` : `Enviado: ${escapeHtml(formatDateTime(item.uploadedAt))}`}</span>
        ${item.hasThumbnail ? '<span>Thumbnail enviada</span>' : ''}
      </div>

      ${item.failureReason ? `<p class="text-xs ${UI.danger}">${escapeHtml(item.failureReason)}</p>` : ''}
      ${item.thumbnailWarning ? `<p class="text-xs ${UI.warning}">${escapeHtml(item.thumbnailWarning)}</p>` : ''}

      ${isEditing ? `
        <div class="rounded-lg border ${UI.border} bg-[var(--genfy-elevated)] p-3 flex flex-wrap items-end gap-2">
          <div class="flex-1 min-w-[220px]">
            <label class="${UI.label}">Nova data e hora</label>
            <input type="datetime-local" data-pub-reschedule-input="${escapeHtml(item.id)}" value="${escapeHtml(toLocalInput(schedule))}" class="${UI.input}" />
          </div>
          <button type="button" data-pub-action="save-reschedule" data-id="${escapeHtml(item.id)}" class="${UI.buttonBase} ${UI.buttonPrimary} text-xs">Salvar</button>
          <button type="button" data-pub-action="cancel-edit" data-id="${escapeHtml(item.id)}" class="${UI.buttonBase} ${UI.buttonGhost} text-xs">Voltar</button>
        </div>
      ` : ''}

      <div class="flex flex-wrap items-center gap-2 pt-1">
        ${item.videoId ? `<a href="https://www.youtube.com/watch?v=${encodeURIComponent(item.videoId)}" target="_blank" rel="noopener noreferrer" class="${UI.buttonBase} ${UI.buttonSecondary} text-xs">Abrir no YouTube ↗</a>` : ''}
        ${canReschedule ? `<button type="button" data-pub-action="reschedule" data-id="${escapeHtml(item.id)}" class="${UI.buttonBase} ${UI.buttonGhost} text-xs">Remarcar</button>` : ''}
        ${canCancel ? `<button type="button" data-pub-action="cancel" data-id="${escapeHtml(item.id)}" class="${UI.buttonBase} ${UI.buttonGhost} text-xs ${UI.warning}">Cancelar agendamento</button>` : ''}
        ${canDeleteRemote ? `<button type="button" data-pub-action="delete-remote" data-id="${escapeHtml(item.id)}" class="${UI.buttonBase} ${UI.buttonGhost} text-xs ${UI.danger}">Excluir do YouTube</button>` : ''}
        ${canRemoveLocal ? `<button type="button" data-pub-action="remove-local" data-id="${escapeHtml(item.id)}" class="${UI.buttonBase} ${UI.buttonGhost} text-xs">Remover do histórico</button>` : ''}
      </div>
    </div>
  `;
}

export function renderScheduledVideos({
  publications,
  quota,
  canPublish,
  authBusy,
  refreshing,
  editingId,
  listError,
  busy
}) {
  const list = Array.isArray(publications) ? publications : [];

  return `
    <div class="space-y-4">
      ${renderQuota(quota)}
      <div class="${UI.card} p-5 cursor-default">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div class="flex items-start gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-[var(--genfy-primary-soft)] ${UI.primary} flex items-center justify-center flex-shrink-0">
              ${icon('calendar', 'w-4 h-4')}
            </div>
            <div class="min-w-0">
              <h4 class="text-base font-semibold tracking-tight ${UI.textStrong}">Publicações no YouTube</h4>
              <p class="text-sm ${UI.muted} mt-1">Acompanhe envios, agendamentos e o status real retornado pela API.</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            ${!canPublish ? `
              <button type="button" id="genfy-publish-auth-inline" class="${UI.buttonBase} ${UI.buttonPrimary} text-xs" ${authBusy ? 'disabled' : ''}>
                ${authBusy ? 'Autorizando...' : 'Conectar publicação'}
              </button>
            ` : `
              <button type="button" id="btn-refresh-publications" class="${UI.buttonBase} ${UI.buttonSecondary} text-xs" ${refreshing || busy ? 'disabled' : ''}>
                ${refreshing ? 'Atualizando...' : 'Atualizar status'}
              </button>
            `}
          </div>
        </div>

        <div id="pub-list-error" class="mb-3 ${listError ? '' : 'hidden'} rounded-lg p-2.5 text-xs whitespace-pre-line ${UI.alertError}">${escapeHtml(listError || '')}</div>

        ${list.length === 0
          ? `<div class="text-center py-10"><div class="w-10 h-10 rounded-full bg-[var(--genfy-elevated)] ${UI.muted} flex items-center justify-center mx-auto mb-3">${icon('youtube', 'w-5 h-5')}</div><p class="text-sm ${UI.textStrong}">Nenhum vídeo enviado pelo GENFY ainda.</p><p class="text-xs ${UI.muted} mt-1">Use o formulário acima para enviar ou agendar o primeiro vídeo.</p></div>`
          : `<div class="space-y-3">${list.map((item) => renderPublication(item, { canPublish, editingId, busy })).join('')}</div>`}
      </div>
    </div>
  `;
}
