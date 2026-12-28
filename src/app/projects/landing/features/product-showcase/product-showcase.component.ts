import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, Output, inject } from '@angular/core';

interface ProductTab {
  readonly label: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly status: string;
}

@Component({
  selector: 'landing-product-showcase',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-showcase.component.html',
  styleUrl: './product-showcase.component.css',
})
export class ProductShowcaseComponent {
  private readonly cdr = inject(ChangeDetectorRef);

  @Input() embedded = false;
  @Input() set selectedIndex(value: number) {
    if (value >= 0 && value < this.products.length) {
      this.activeProduct = value;
      this.cdr.markForCheck();
    }
  }
  @Output() readonly selectedIndexChange = new EventEmitter<number>();
  protected activeProduct = 0;

  protected readonly products: readonly ProductTab[] = [
    { label: 'Project Management', eyebrow: 'WORKSPACE / PROJECTS', title: 'Project roadmap', description: 'Plan work and see progress clearly.', icon: '▦', status: 'Organize work' },
    { label: 'Chat Workspace', eyebrow: 'WORKSPACE / CHAT', title: 'Team conversations', description: 'Keep context close to your work.', icon: '◌', status: 'Stay connected' },
    { label: 'GitHub Integration', eyebrow: 'WORKSPACE / CODE', title: 'Repository activity', description: 'Bring code changes into the conversation.', icon: '⌘', status: 'Connect code' },
    { label: 'Developer Dashboard', eyebrow: 'WORKSPACE / INSIGHTS', title: 'Team overview', description: 'Understand momentum at a glance.', icon: '◷', status: 'See the bigger picture' },
  ];

  protected readonly trackByProduct = (index: number): number => index;

  protected selectProduct(index: number): void {
    this.activeProduct = index;
    this.cdr.markForCheck();
    this.selectedIndexChange.emit(index);
  }

  protected handleTabKeydown(event: KeyboardEvent, index: number): void {
    const last = this.products.length - 1;
    let next = index;
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    this.selectProduct(next);
    document.getElementById(`product-tab-${next}`)?.focus();
  }
}
