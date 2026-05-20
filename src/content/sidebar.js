// AI Sidebar — Floating glassmorphism sidebar injected into web pages
// Uses Shadow DOM for complete CSS isolation

let sidebarInstance = null;

export function initSidebar() {
  if (sidebarInstance) return;
  sidebarInstance = new FaahSidebar();
}

class FaahSidebar {
  constructor() {
    this.isOpen = false;
    this.isLoading = false;
    this.isDragging = false;
    this.dragOffset = { x: 0, y: 0 };
    this.abortController = null;

    this.createHost();
    this.injectStyles();
    this.createFAB();
    this.createPanel();
    this.attachDragListeners();
  }

  createHost() {
    this.host = document.createElement('div');
    this.host.id = 'faah-ai-sidebar-host';
    this.host.style.cssText = 'position:fixed;z-index:2147483647;top:0;left:0;width:0;height:0;pointer-events:none;';
    document.body.appendChild(this.host);
    this.shadow = this.host.attachShadow({ mode: 'closed' });
  }

  injectStyles() {
    const style = document.createElement('style');
    style.textContent = SIDEBAR_CSS;
    this.shadow.appendChild(style);
  }

  createFAB() {
    this.fab = document.createElement('button');
    this.fab.className = 'faah-fab';
    this.fab.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/><path d="M18 2l.5 1.5L20 4l-1.5.5L18 6l-.5-1.5L16 4l1.5-.5L18 2z" opacity="0.7"/></svg>`;
    this.fab.title = 'Faah AI Sidebar';
    this.fab.style.cssText = 'right:20px;bottom:20px;';
    this.fab.addEventListener('click', (e) => {
      if (!this.isDragging) this.toggle();
    });
    this.shadow.appendChild(this.fab);
  }

  createPanel() {
    this.panel = document.createElement('div');
    this.panel.className = 'faah-panel';
    this.panel.innerHTML = `
      <div class="panel-header">
        <div class="panel-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/></svg>
          <span>Faah AI</span>
        </div>
        <button class="panel-close" title="Close">&times;</button>
      </div>

      <div class="panel-actions">
        <button class="action-btn" data-action="generate-answer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          Generate Answer
        </button>
        <button class="action-btn" data-action="rewrite">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
          Rewrite
        </button>
        <button class="action-btn" data-action="cover-letter">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          Cover Letter
        </button>
        <button class="action-btn" data-action="summarize-jd">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h7"/></svg>
          Summarize JD
        </button>
        <button class="action-btn" data-action="improve-resume">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          Improve Resume
        </button>
      </div>

      <div class="panel-input-area">
        <textarea class="panel-input" placeholder="Ask AI anything..." rows="3"></textarea>
        <button class="panel-send" title="Send">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </div>

      <div class="panel-response-area" style="display:none;">
        <div class="response-header">
          <span class="response-label">Response</span>
          <div class="response-actions">
            <button class="resp-btn" data-resp="copy" title="Copy">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
            </button>
            <button class="resp-btn" data-resp="retry" title="Retry">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>
            </button>
            <button class="resp-btn resp-stop" data-resp="stop" title="Stop" style="display:none;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
            </button>
          </div>
        </div>
        <div class="response-content"></div>
      </div>

      <div class="panel-loading" style="display:none;">
        <div class="loading-dots"><span></span><span></span><span></span></div>
        <span>Thinking...</span>
      </div>
    `;

    // Close button
    this.panel.querySelector('.panel-close').addEventListener('click', () => this.close());

    // Send button
    this.panel.querySelector('.panel-send').addEventListener('click', () => this.handleSend());

    // Enter to send (Ctrl+Enter or Cmd+Enter)
    this.panel.querySelector('.panel-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        this.handleSend();
      }
    });

    // Quick action buttons
    this.panel.querySelectorAll('.action-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.handleAction(btn.dataset.action));
    });

    // Response action buttons
    this.panel.querySelector('[data-resp="copy"]').addEventListener('click', () => this.copyResponse());
    this.panel.querySelector('[data-resp="retry"]').addEventListener('click', () => this.retryLast());
    this.panel.querySelector('[data-resp="stop"]').addEventListener('click', () => this.stopGeneration());

    this.shadow.appendChild(this.panel);
  }

  attachDragListeners() {
    let startX, startY, startRight, startBottom;
    let moved = false;

    this.fab.addEventListener('mousedown', (e) => {
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const rect = this.fab.getBoundingClientRect();
      startRight = window.innerWidth - rect.right;
      startBottom = window.innerHeight - rect.bottom;

      const onMove = (e) => {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
          moved = true;
          this.isDragging = true;
          this.fab.style.right = Math.max(0, startRight - dx) + 'px';
          this.fab.style.bottom = Math.max(0, startBottom - dy) + 'px';
        }
      };

      const onUp = () => {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
        setTimeout(() => { this.isDragging = false; }, 100);
      };

      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    this.panel.classList.add('open');
    this.fab.classList.add('active');
    // Position panel near FAB
    const fabRect = this.fab.getBoundingClientRect();
    this.panel.style.right = (window.innerWidth - fabRect.right) + 'px';
    this.panel.style.bottom = (window.innerHeight - fabRect.top + 10) + 'px';
  }

  close() {
    this.isOpen = false;
    this.panel.classList.remove('open');
    this.fab.classList.remove('active');
  }

  getSelectedText() {
    return window.getSelection()?.toString()?.trim() || '';
  }

  getPageContext() {
    const title = document.title || '';
    const meta = document.querySelector('meta[name="description"]')?.content || '';
    return `Page: ${title}\n${meta}`.trim();
  }

  async handleSend() {
    const input = this.panel.querySelector('.panel-input');
    const text = input.value.trim();
    if (!text || this.isLoading) return;

    this.lastPrompt = text;
    await this.sendToAI(text);
  }

  async handleAction(action) {
    if (this.isLoading) return;

    const selected = this.getSelectedText();
    const context = this.getPageContext();
    let prompt = '';

    switch (action) {
      case 'generate-answer':
        prompt = selected
          ? `Answer this question professionally for a job application. Question: "${selected}"\n\nContext: ${context}`
          : `Based on the current page, generate a professional answer for the main question on this job application.\n\nContext: ${context}`;
        break;
      case 'rewrite':
        if (!selected) { this.showError('Select some text on the page first.'); return; }
        prompt = `Rewrite this text to be more professional and polished for a job application. Keep the same meaning but improve clarity and impact:\n\n"${selected}"`;
        break;
      case 'cover-letter':
        prompt = `Write a professional, concise cover letter for this job. Use the context from the page.\n\nContext: ${context}\n\n${selected ? `Additional info: ${selected}` : ''}`;
        break;
      case 'summarize-jd':
        prompt = `Summarize the key requirements, responsibilities, and qualifications from this job description in bullet points:\n\nContext: ${context}\n\n${selected || document.body.innerText.substring(0, 3000)}`;
        break;
      case 'improve-resume':
        if (!selected) { this.showError('Select resume bullet points to improve.'); return; }
        prompt = `Improve these resume bullet points. Make them more impactful using action verbs, quantifiable achievements, and professional language:\n\n"${selected}"`;
        break;
      default:
        return;
    }

    this.lastPrompt = prompt;
    this.panel.querySelector('.panel-input').value = '';
    await this.sendToAI(prompt);
  }

  async sendToAI(prompt) {
    this.setLoading(true);
    this.showResponseArea();
    this.setResponse('');

    try {
      this.abortController = new AbortController();
      const timeoutId = setTimeout(() => {
        this.abortController?.abort();
      }, 120000); // 2 min timeout

      const response = await chrome.runtime.sendMessage({
        action: 'SIDEBAR_AI_REQUEST',
        data: { prompt },
      });

      clearTimeout(timeoutId);

      if (response?.error) {
        this.showError(response.error);
      } else if (response?.answer) {
        this.setResponse(response.answer);
      } else {
        this.showError('No response received.');
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        // User cancelled — no message needed
      } else if (err.message?.includes('Extension context invalidated') || err.message?.includes('context invalidated')) {
        this.showError('Extension was updated. Please refresh this page (F5) to reconnect.');
      } else {
        this.showError(err.message || 'Failed to get AI response.');
      }
    } finally {
      this.setLoading(false);
      this.abortController = null;
    }
  }

  setLoading(loading) {
    this.isLoading = loading;
    const loader = this.panel.querySelector('.panel-loading');
    const stopBtn = this.panel.querySelector('[data-resp="stop"]');
    loader.style.display = loading ? 'flex' : 'none';
    stopBtn.style.display = loading ? 'inline-flex' : 'none';
    this.panel.querySelectorAll('.action-btn, .panel-send').forEach((b) => {
      b.style.opacity = loading ? '0.5' : '1';
      b.style.pointerEvents = loading ? 'none' : 'auto';
    });
  }

  showResponseArea() {
    this.panel.querySelector('.panel-response-area').style.display = 'block';
  }

  setResponse(text) {
    const content = this.panel.querySelector('.response-content');
    // Simple markdown-like rendering
    content.innerHTML = text
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/^[-*] (.+)/gm, '<li>$1</li>')
      .replace(/\n/g, '<br>');
  }

  showError(msg) {
    const content = this.panel.querySelector('.response-content');
    content.innerHTML = `<span class="error-text">${msg}</span>`;
    this.panel.querySelector('.panel-response-area').style.display = 'block';
  }

  copyResponse() {
    const content = this.panel.querySelector('.response-content');
    const text = content.innerText || content.textContent;
    navigator.clipboard.writeText(text).then(() => {
      const btn = this.panel.querySelector('[data-resp="copy"]');
      btn.innerHTML = '<span style="font-size:11px">✓</span>';
      setTimeout(() => {
        btn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>';
      }, 1500);
    });
  }

  retryLast() {
    if (this.lastPrompt && !this.isLoading) {
      this.sendToAI(this.lastPrompt);
    }
  }

  stopGeneration() {
    if (this.abortController) {
      this.abortController.abort();
      this.setLoading(false);
    }
  }
}

// ─── Sidebar CSS (glassmorphism dark theme) ────────────────────────
const SIDEBAR_CSS = `
  * { margin: 0; padding: 0; box-sizing: border-box; }

  .faah-fab {
    position: fixed;
    pointer-events: auto;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 1px solid rgba(99, 102, 241, 0.4);
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.9), rgba(79, 70, 229, 0.95));
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4), 0 0 40px rgba(99, 102, 241, 0.1);
    transition: transform 0.2s, box-shadow 0.2s;
    z-index: 2147483647;
    user-select: none;
  }
  .faah-fab:hover {
    transform: scale(1.08);
    box-shadow: 0 6px 28px rgba(99, 102, 241, 0.5), 0 0 60px rgba(99, 102, 241, 0.15);
  }
  .faah-fab.active {
    background: linear-gradient(135deg, rgba(79, 70, 229, 0.95), rgba(67, 56, 202, 1));
    border-color: rgba(129, 140, 248, 0.5);
  }

  .faah-panel {
    position: fixed;
    pointer-events: auto;
    width: 360px;
    max-height: 520px;
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(15, 15, 20, 0.88);
    backdrop-filter: blur(24px) saturate(180%);
    -webkit-backdrop-filter: blur(24px) saturate(180%);
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5), 0 0 80px rgba(99, 102, 241, 0.06);
    color: #e2e8f0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 13px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    opacity: 0;
    transform: translateY(12px) scale(0.96);
    transition: opacity 0.25s ease, transform 0.25s ease;
    pointer-events: none;
    z-index: 2147483646;
  }
  .faah-panel.open {
    opacity: 1;
    transform: translateY(0) scale(1);
    pointer-events: auto;
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    background: rgba(255, 255, 255, 0.02);
  }
  .panel-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    font-size: 14px;
    color: #c7d2fe;
  }
  .panel-close {
    background: none;
    border: none;
    color: #64748b;
    font-size: 20px;
    cursor: pointer;
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px;
    transition: background 0.15s, color 0.15s;
  }
  .panel-close:hover { background: rgba(255,255,255,0.06); color: #e2e8f0; }

  .panel-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 10px 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  }
  .action-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 10px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.06);
    background: rgba(255, 255, 255, 0.03);
    color: #94a3b8;
    font-size: 11.5px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;
  }
  .action-btn:hover {
    background: rgba(99, 102, 241, 0.12);
    border-color: rgba(99, 102, 241, 0.3);
    color: #c7d2fe;
  }

  .panel-input-area {
    display: flex;
    gap: 8px;
    padding: 10px 14px;
    align-items: flex-end;
  }
  .panel-input {
    flex: 1;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 10px;
    padding: 8px 12px;
    color: #e2e8f0;
    font-size: 12.5px;
    font-family: inherit;
    resize: none;
    outline: none;
    transition: border-color 0.2s;
    line-height: 1.5;
  }
  .panel-input:focus {
    border-color: rgba(99, 102, 241, 0.5);
  }
  .panel-input::placeholder { color: #475569; }
  .panel-send {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    border: none;
    background: linear-gradient(135deg, #6366f1, #4f46e5);
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: opacity 0.15s, transform 0.15s;
  }
  .panel-send:hover { opacity: 0.9; transform: scale(1.04); }

  .panel-response-area {
    border-top: 1px solid rgba(255, 255, 255, 0.04);
    flex: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .response-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 14px;
  }
  .response-label {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #64748b;
  }
  .response-actions { display: flex; gap: 4px; }
  .resp-btn {
    width: 26px;
    height: 26px;
    border-radius: 6px;
    border: 1px solid rgba(255,255,255,0.06);
    background: rgba(255,255,255,0.03);
    color: #64748b;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s;
  }
  .resp-btn:hover { background: rgba(255,255,255,0.08); color: #e2e8f0; }
  .resp-stop { border-color: rgba(239,68,68,0.3); }
  .resp-stop:hover { background: rgba(239,68,68,0.15); color: #fca5a5; }

  .response-content {
    padding: 0 14px 14px;
    overflow-y: auto;
    max-height: 200px;
    font-size: 12.5px;
    line-height: 1.65;
    color: #cbd5e1;
    word-wrap: break-word;
  }
  .response-content strong { color: #e2e8f0; }
  .response-content code {
    background: rgba(99, 102, 241, 0.12);
    padding: 1px 5px;
    border-radius: 4px;
    font-size: 11.5px;
    color: #c7d2fe;
  }
  .response-content li {
    list-style: none;
    padding-left: 12px;
    position: relative;
    margin-bottom: 3px;
  }
  .response-content li::before {
    content: '•';
    position: absolute;
    left: 0;
    color: #6366f1;
  }
  .error-text { color: #fca5a5; }

  .panel-loading {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    color: #64748b;
    font-size: 12px;
    border-top: 1px solid rgba(255,255,255,0.04);
  }
  .loading-dots {
    display: flex;
    gap: 4px;
  }
  .loading-dots span {
    width: 5px;
    height: 5px;
    background: #6366f1;
    border-radius: 50%;
    animation: faah-dot-bounce 1.2s infinite ease-in-out;
  }
  .loading-dots span:nth-child(2) { animation-delay: 0.2s; }
  .loading-dots span:nth-child(3) { animation-delay: 0.4s; }

  @keyframes faah-dot-bounce {
    0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
    40% { opacity: 1; transform: scale(1.1); }
  }
`;
