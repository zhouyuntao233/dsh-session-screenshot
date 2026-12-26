/**
 * Modal-owned styles for the screenshot flow. Every color is a DSH theme token
 * (or a color-mix derived from one), so light and dark themes stay consistent.
 */
export const STYLES = `
.dsh-sss-root {
  box-sizing: border-box;
  pointer-events: auto;
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
  isolation: isolate;
  animation: dsh-sss-fade-in 140ms ease-out;
}
.dsh-sss-mask {
  position: absolute;
  inset: var(--dsh-frame-chrome-top, 0px) 0 0;
  background: var(--dsw-alias-bg-mask-1, color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent));
  backdrop-filter: blur(6px);
}
.dsh-sss-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  border: 0;
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  white-space: nowrap;
}
.dsh-sss-dialog {
  box-sizing: border-box;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: min(960px, 100%);
  max-height: 100%;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-panel, 16px);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent, 0 20px 64px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent));
  outline: none;
  animation: dsh-sss-dialog-in 160ms ease-out;
}
.dsh-sss-dialog:focus { outline: none; }
.dsh-sss-dialog[data-phase='preparing'],
.dsh-sss-dialog[data-phase='rendering'],
.dsh-sss-dialog[data-phase='error'] {
  width: min(560px, 100%);
}
.dsh-sss-dialog[data-phase='ready'] {
  height: min(840px, 100%);
}
.dsh-sss-head {
  flex: none;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px 12px;
}
.dsh-sss-heading { min-width: 0; }
.dsh-sss-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
}
.dsh-sss-subtitle {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.dsh-sss-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-top: -2px;
  margin-right: -4px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.dsh-sss-close:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); }
.dsh-sss-close:focus-visible,
.dsh-sss-button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.dsh-sss-body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  padding: 0 24px;
}
.dsh-sss-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 188px;
  padding: 18px 12px 26px;
  text-align: center;
}
.dsh-sss-spinner {
  width: 28px;
  height: 28px;
  box-sizing: border-box;
  border: 3px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent);
  border-top-color: var(--dsw-alias-brand-primary);
  border-radius: 50%;
  animation: dsh-sss-spin 900ms linear infinite;
}
.dsh-sss-loading-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
  font-weight: 600;
}
.dsh-sss-loading-text {
  margin: 0;
  min-height: 20px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.dsh-sss-progress {
  width: min(320px, 100%);
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
}
.dsh-sss-progress-fill {
  width: 0;
  height: 100%;
  border-radius: inherit;
  background: var(--dsw-alias-brand-primary);
  transition: width 160ms ease-out;
}
.dsh-sss-progress.is-indeterminate .dsh-sss-progress-fill {
  width: 38%;
  animation: dsh-sss-indeterminate 1400ms ease-in-out infinite;
}
.dsh-sss-error {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 10px 0 8px;
  padding: 16px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}
.dsh-sss-error-icon {
  flex: none;
  margin-top: 3px;
  color: var(--dsw-alias-state-error-primary);
}
.dsh-sss-error-text { margin: 0; overflow-wrap: anywhere; }
.dsh-sss-ready {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}
.dsh-sss-meta {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-sss-subject {
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-sss-dimensions { flex: none; font-variant-numeric: tabular-nums; }
.dsh-sss-preview {
  flex: 1 1 auto;
  min-height: 80px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-sss-image {
  display: block;
  width: 100%;
  height: auto;
  user-select: none;
}
.dsh-sss-footer {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 24px 20px;
}
.dsh-sss-notice {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.dsh-sss-notice.is-success { color: var(--dsw-alias-state-success-primary); }
.dsh-sss-notice.is-error { color: var(--dsw-alias-state-error-primary); }
.dsh-sss-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}
.dsh-sss-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 22px;
  white-space: nowrap;
  cursor: pointer;
}
.dsh-sss-button:disabled { opacity: 0.45; cursor: default; }
.dsh-sss-button.is-secondary { border-color: var(--dsw-alias-border-l2); }
.dsh-sss-button.is-secondary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}
.dsh-sss-button.is-primary {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
  color: var(--dsw-alias-label-primary-foreground, var(--dsw-alias-bg-base));
}
.dsh-sss-button.is-primary:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
}
.dsh-sss-button.is-quiet { color: var(--dsw-alias-label-secondary); }
.dsh-sss-button.is-quiet:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}
@keyframes dsh-sss-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes dsh-sss-dialog-in { from { opacity: 0; transform: translateY(4px) scale(0.99); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes dsh-sss-spin { to { transform: rotate(360deg); } }
@keyframes dsh-sss-indeterminate {
  0% { transform: translateX(-110%); }
  55% { transform: translateX(150%); }
  100% { transform: translateX(280%); }
}
@media (max-width: 640px) {
  .dsh-sss-root { padding: max(12px, var(--dsh-frame-overlay-top, 12px)) 12px; }
  .dsh-sss-dialog { max-height: 100%; }
  .dsh-sss-dialog[data-phase='ready'] { height: 100%; }
  .dsh-sss-head { padding: 16px 16px 10px; }
  .dsh-sss-body { padding: 0 16px; }
  .dsh-sss-footer { padding: 12px 16px 16px; }
  .dsh-sss-actions { justify-content: stretch; }
  .dsh-sss-actions .dsh-sss-button { flex: 1 1 auto; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-sss-root,
  .dsh-sss-dialog,
  .dsh-sss-spinner,
  .dsh-sss-progress.is-indeterminate .dsh-sss-progress-fill {
    animation: none;
  }
  .dsh-sss-progress-fill { transition: none; }
}
`
