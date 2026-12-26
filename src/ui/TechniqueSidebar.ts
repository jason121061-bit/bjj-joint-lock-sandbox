import { TECHNIQUE_CATEGORY_META, type TechniqueEntry } from '../engine/tacticalTypes';

export interface TechniqueSidebarCallbacks {
  onSelect: (id: string) => void;
  onToggleBeginnerFilter: (onlyBeginner: boolean) => void;
  onCloseMobileDrawer: () => void;
}

export class TechniqueSidebar {
  private onlyBeginner = false;
  private activeId: string;
  private readonly listEl: HTMLElement;
  private readonly countEl: HTMLElement;

  constructor(
    private readonly host: HTMLElement,
    private readonly entries: TechniqueEntry[],
    initialId: string,
    private readonly callbacks: TechniqueSidebarCallbacks,
  ) {
    this.activeId = initialId;
    this.host.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'lib-header';
    header.innerHTML = `
      <div class="lib-title-row">
        <span class="lib-title">动作库清单</span>
        <span class="lib-count" data-count></span>
        <button type="button" class="lib-close-btn" data-close aria-label="收起动作库">×</button>
      </div>
      <label class="lib-filter-row">
        <input type="checkbox" data-beginner />
        <span>只看新手基础防守</span>
      </label>
    `;

    this.countEl = header.querySelector('[data-count]') as HTMLElement;
    const checkbox = header.querySelector('[data-beginner]') as HTMLInputElement;
    checkbox.addEventListener('change', () => {
      this.onlyBeginner = checkbox.checked;
      this.callbacks.onToggleBeginnerFilter(this.onlyBeginner);
      this.renderList();
    });

    const closeBtn = header.querySelector('[data-close]') as HTMLButtonElement;
    closeBtn.addEventListener('click', () => this.callbacks.onCloseMobileDrawer());

    this.listEl = document.createElement('div');
    this.listEl.className = 'lib-list';

    this.host.append(header, this.listEl);
    this.renderList();
  }

  setActive(id: string): void {
    this.activeId = id;
    const buttons = this.listEl.querySelectorAll<HTMLButtonElement>('[data-tech-id]');
    buttons.forEach((btn) => {
      const active = btn.dataset.techId === id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  private renderList(): void {
    const filtered = this.onlyBeginner
      ? this.entries.filter((e) => e.beginnerFriendly)
      : this.entries;
    this.countEl.textContent = `${filtered.length}/${this.entries.length}`;
    this.listEl.innerHTML = '';

    for (const meta of TECHNIQUE_CATEGORY_META) {
      const groupEntries = filtered.filter((e) => e.category === meta.id);
      if (groupEntries.length === 0) continue;

      const section = document.createElement('div');
      section.className = 'lib-group';

      const heading = document.createElement('div');
      heading.className = 'lib-group-title';
      heading.textContent = meta.label;
      section.appendChild(heading);

      for (const entry of groupEntries) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `lib-item${entry.id === this.activeId ? ' is-active' : ''}`;
        btn.dataset.techId = entry.id;
        btn.setAttribute('aria-current', entry.id === this.activeId ? 'true' : 'false');

        const badge =
          entry.tier === 'full_interactive'
            ? '<span class="lib-badge is-full">推演</span>'
            : '<span class="lib-badge is-base">位姿</span>';
        const beginnerTag = entry.beginnerFriendly
          ? '<span class="lib-dot-beginner" title="新手基础">●</span>'
          : '';

        btn.innerHTML = `
          <div class="lib-item-main">
            <span class="lib-item-name">${beginnerTag}${entry.name}</span>
            ${badge}
          </div>
          <div class="lib-item-en">${entry.enName}</div>
        `;
        btn.addEventListener('click', () => {
          this.callbacks.onSelect(entry.id);
          this.callbacks.onCloseMobileDrawer();
        });
        section.appendChild(btn);
      }

      this.listEl.appendChild(section);
    }
  }
}
