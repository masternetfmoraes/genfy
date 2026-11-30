import { UI } from '../../../../ui/designSystem.js';
import { icon } from '../../../../ui/icons.js';
import { escapeHtml } from '../../../../core/format.js';
import {
  DEFAULT_LANGUAGE,
  DEFAULT_VIDEO_CATEGORY_ID,
  MAX_DESCRIPTION_LENGTH,
  MAX_TAGS_LENGTH,
  MAX_TITLE_LENGTH,
  PUBLICATION_PRIVACY_LABELS
} from '../../../../constants.js';

function options(items, selected, valueKey, labelKey) {
  return items.map((item) => {
    const value = item[valueKey];
    return `<option value="${escapeHtml(value)}" ${value === selected ? 'selected' : ''}>${escapeHtml(item[labelKey])}</option>`;
  }).join('');
}

function sectionTitle(iconName, title, subtitle) {
  return `
    <div class="flex items-start gap-3 mb-3">
      <div class="w-8 h-8 rounded-lg bg-[var(--genfy-primary-soft)] ${UI.primary} flex items-center justify-center flex-shrink-0">
        ${icon(iconName, 'w-4 h-4')}
      </div>
      <div class="min-w-0">
        <h5 class="text-sm font-semibold ${UI.textStrong}">${title}</h5>
        ${subtitle ? `<p class="text-xs ${UI.muted} mt-0.5">${subtitle}</p>` : ''}
      </div>
    </div>
  `;
}

export function renderUploadForm({
  categories,
  languages,
  canPublish,
  authBusy,
  busy,
  progress,
  success,
  error,
  thumbnailWarning,
  minSchedule
}) {
  const disabled = !canPublish || busy ? 'disabled' : '';
  const pct = Math.max(0, Math.min(100, Math.round((progress || 0) * 100)));

  return `
    <div class="${UI.card} p-5 lg:p-6 cursor-default" id="genfy-publish-upload">
      <div class="flex flex-wrap items-start justify-between gap-3 pb-4 border-b ${UI.divider}">
        <div class="flex items-start gap-3 min-w-0">
          <div class="w-10 h-10 rounded-lg bg-[var(--genfy-primary-soft)] ${UI.primary} flex items-center justify-center flex-shrink-0">
            ${icon('upload', 'w-5 h-5')}
          </div>
          <div class="min-w-0">
            <h4 class="text-lg font-semibold tracking-tight ${UI.textStrong}">Publicar ou agendar no YouTube</h4>
            <p class="text-sm ${UI.muted} mt-1">Envie vídeos diretamente do navegador para o YouTube.</p>
          </div>
        </div>
        <span class="${UI.badgeBase} ${canPublish ? UI.badgeStatusActive : UI.badgeStatusOnHold}">
          <span class="w-1.5 h-1.5 rounded-full ${canPublish ? 'bg-[var(--genfy-success)]' : 'bg-[var(--genfy-warning)]'}" aria-hidden="true"></span>
          ${canPublish ? 'YouTube conectado' : 'Conexão necessária'}
        </span>
      </div>

      ${!canPublish ? `
        <div class="mt-4 rounded-lg p-4 ${UI.alertWarning} flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-start gap-3 min-w-0">
            <span class="mt-0.5 flex-shrink-0">${icon('alert', 'w-4 h-4')}</span>
            <p class="text-xs leading-relaxed">
              Para enviar vídeos, autorize o GENFY a publicar e editar no seu canal. A permissão é solicitada separadamente e pode ser revogada no Google.
            </p>
          </div>
          <button type="button" id="genfy-publish-auth" class="${UI.buttonBase} ${UI.buttonPrimary}" ${authBusy ? 'disabled' : ''}>
            ${icon('youtube', 'w-4 h-4')}
            ${authBusy ? 'Aguardando autorização...' : 'Conectar publicação no YouTube'}
          </button>
        </div>
      ` : ''}

      <div id="pub-form-error" class="mt-4 ${error ? '' : 'hidden'} rounded-lg p-3 text-xs whitespace-pre-line ${UI.alertError}">${escapeHtml(error || '')}</div>
      <div id="pub-form-success" class="mt-4 ${success ? '' : 'hidden'} rounded-lg p-3 text-xs whitespace-pre-line ${UI.alertSuccess}">${escapeHtml(success || '')}</div>
      <div id="pub-thumb-warning" class="mt-4 ${thumbnailWarning ? '' : 'hidden'} rounded-lg p-3 text-xs whitespace-pre-line ${UI.alertWarning}">${escapeHtml(thumbnailWarning || '')}</div>

      ${busy ? `
        <div class="mt-4 rounded-lg border ${UI.border} bg-[var(--genfy-elevated)] p-4" aria-live="polite">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-2">
            <p class="text-sm font-medium ${UI.textBody}" id="pub-progress-label">Enviando vídeo... ${pct}%</p>
            <button type="button" id="btn-cancel-upload" class="${UI.buttonBase} ${UI.buttonGhost} text-xs">Cancelar envio</button>
          </div>
          <div class="${UI.progressTrack}">
            <div id="pub-progress-fill" class="${UI.progressFill}" style="width:${pct}%"></div>
          </div>
          <p class="text-xs ${UI.muted} mt-2">Mantenha esta aba aberta até o envio terminar. Depois disso, o YouTube publica no horário agendado mesmo com o Chrome fechado.</p>
        </div>
      ` : ''}

      <form id="pub-form" class="mt-5">
        <fieldset ${disabled} class="grid grid-cols-1 xl:grid-cols-2 gap-5 ${disabled ? 'opacity-60' : ''}">
          <div class="space-y-5 min-w-0">
            <section class="${UI.panel}" aria-label="Arquivo">
              ${sectionTitle('file', 'Arquivo', 'O vídeo é enviado diretamente para o YouTube.')}
              <div class="space-y-3">
                <label for="pub-video-file" class="${UI.label}">Arquivo de vídeo <span class="${UI.danger}">*</span></label>
                <label for="pub-video-file" class="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed ${UI.border} bg-[var(--genfy-surface)] px-4 py-6 text-center cursor-pointer transition-colors hover:bg-[var(--genfy-elevated)]">
                  ${icon('upload', 'w-6 h-6 text-[var(--genfy-primary)]')}
                  <span class="text-sm font-medium ${UI.textStrong}">Selecionar arquivo de vídeo</span>
                  <span class="text-xs ${UI.muted}">MP4, MOV, WebM, MKV, AVI, WMV ou FLV • até 256 GB</span>
                  <input id="pub-video-file" name="file" type="file" accept="video/*,.mkv,.avi,.mov,.wmv,.flv,.webm" required class="sr-only" />
                </label>
                <p id="pub-file-label" class="text-xs ${UI.muted}">Nenhum arquivo selecionado.</p>

                <div class="border-t ${UI.divider} pt-3">
                  <label for="pub-thumbnail" class="${UI.label}">Thumbnail <span class="${UI.muted} font-normal">(opcional)</span></label>
                  <label for="pub-thumbnail" class="flex items-center gap-3 rounded-lg border ${UI.border} bg-[var(--genfy-surface)] px-3 py-2.5 cursor-pointer transition-colors hover:bg-[var(--genfy-elevated)]">
                    ${icon('image', 'w-5 h-5 text-[var(--genfy-muted)] flex-shrink-0')}
                    <span class="text-sm ${UI.textBody}">Selecionar imagem de capa</span>
                    <input id="pub-thumbnail" name="thumbnail" type="file" accept="image/jpeg,image/png" class="sr-only" />
                  </label>
                  <p id="pub-thumbnail-label" class="text-xs ${UI.muted} mt-1">JPG ou PNG, até 2 MB. Requer canal verificado.</p>
                </div>
              </div>
            </section>

            <section class="${UI.panel}" aria-label="Informações do vídeo">
              ${sectionTitle('title', 'Informações do vídeo', 'Como o vídeo aparecerá no YouTube.')}
              <div class="space-y-4">
                <div>
                  <label for="pub-title" class="${UI.label}">Título <span class="${UI.danger}">*</span></label>
                  <input id="pub-title" name="title" type="text" required maxlength="${MAX_TITLE_LENGTH}" class="${UI.input}" placeholder="Título do vídeo no YouTube" />
                </div>
                <div>
                  <label for="pub-description" class="${UI.label}">Descrição</label>
                  <textarea id="pub-description" name="description" rows="4" maxlength="${MAX_DESCRIPTION_LENGTH}" class="w-full rounded-lg border border-[var(--genfy-border)] bg-[var(--genfy-surface)] px-3 py-2.5 text-sm text-[var(--genfy-text)] placeholder:text-[var(--genfy-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--genfy-primary-soft)] focus:border-[var(--genfy-primary)] transition-colors resize-y" placeholder="Descrição, links e timestamps..."></textarea>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label for="pub-tags" class="${UI.label}">Tags <span class="${UI.muted} font-normal">(separadas por vírgula)</span></label>
                    <input id="pub-tags" name="tags" type="text" maxlength="${MAX_TAGS_LENGTH}" class="${UI.input}" placeholder="SEO, tutorial, react" />
                  </div>
                  <div>
                    <label for="pub-category" class="${UI.label}">Categoria <span class="${UI.danger}">*</span></label>
                    <select id="pub-category" name="categoryId" class="${UI.input}">
                      ${options(categories, DEFAULT_VIDEO_CATEGORY_ID, 'id', 'title')}
                    </select>
                  </div>
                </div>
                <div>
                  <label for="pub-language" class="${UI.label}">Idioma padrão</label>
                  <select id="pub-language" name="defaultLanguage" class="${UI.input}">
                    ${options(languages, DEFAULT_LANGUAGE, 'code', 'name')}
                  </select>
                </div>
              </div>
            </section>
          </div>

          <div class="space-y-5 min-w-0">
            <section class="${UI.panel}" aria-label="Configuração de publicação">
              ${sectionTitle('calendar', 'Configuração de publicação', 'Escolha quando e como o vídeo será exibido.')}
              <div class="space-y-4">
                <div>
                  <label for="pub-privacy" class="${UI.label}">Privacidade imediata</label>
                  <select id="pub-privacy" name="privacyStatus" class="${UI.input}">
                    ${Object.entries(PUBLICATION_PRIVACY_LABELS).map(([value, label]) => `
                      <option value="${value}" ${value === 'public' ? 'selected' : ''}>${escapeHtml(label)}</option>
                    `).join('')}
                  </select>
                  <p class="text-xs ${UI.muted} mt-1.5">Usada quando não há agendamento.</p>
                </div>
                <div>
                  <label for="pub-schedule" class="${UI.label}">Agendar para <span class="${UI.muted} font-normal">(data e hora)</span></label>
                  <input id="pub-schedule" name="scheduledAt" type="datetime-local" min="${escapeHtml(minSchedule)}" class="${UI.input}" />
                  <p class="text-xs ${UI.muted} mt-1.5">Deixe vazio para publicar imediatamente após o envio.</p>
                </div>
                <div class="rounded-lg border ${UI.border} bg-[var(--genfy-surface)] p-3">
                  <div class="flex items-start gap-2">
                    <span class="${UI.primary} flex-shrink-0">${icon('lock', 'w-4 h-4')}</span>
                    <p class="text-xs ${UI.textBody} leading-relaxed">
                      Se você preencher o agendamento, o vídeo será enviado como privado e ficará público automaticamente no horário escolhido.
                      A privacidade imediata só vale para envios sem agendamento.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <div class="${UI.panel}">
              <div class="flex items-start gap-3 mb-3">
                <div class="w-8 h-8 rounded-lg bg-[var(--genfy-primary-soft)] ${UI.primary} flex items-center justify-center flex-shrink-0">
                  ${icon('check', 'w-4 h-4')}
                </div>
                <div>
                  <h5 class="text-sm font-semibold ${UI.textStrong}">Pronto para enviar</h5>
                  <p class="text-xs ${UI.muted} mt-0.5">O envio usa a autorização do seu canal.</p>
                </div>
              </div>
              <button type="submit" id="btn-publish-video" class="${UI.buttonBase} ${UI.buttonPrimary} w-full">
                ${busy ? 'Enviando...' : 'Enviar para o YouTube'}
              </button>
            </div>
          </div>
        </fieldset>
      </form>
    </div>
  `;
}
