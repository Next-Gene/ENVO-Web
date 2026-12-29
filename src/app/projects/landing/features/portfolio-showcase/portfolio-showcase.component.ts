import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, inject } from '@angular/core';

interface PortfolioProject {
  readonly number: string;
  readonly client: string;
  readonly category: string;
  readonly headline: string;
  readonly description: string;
  readonly image: string;
  readonly imagePosition: string;
  readonly kind: 'estate' | 'mobility' | 'craft' | 'sport' | 'travel' | 'systems' | 'chat';
}

@Component({
  selector: 'landing-portfolio-showcase',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './portfolio-showcase.component.html',
  styleUrl: './portfolio-showcase.component.css',
})
export class PortfolioShowcaseComponent {
  @Input() embedded = false;
  @Input() set selectedIndex(value: number) {
    if (value >= 0 && value < this.projects.length) this.activeProject = value;
  }
  @Output() readonly selectedIndexChange = new EventEmitter<number>();
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected activeProject = 0;
  private dragStartX = 0;
  private dragStartScroll = 0;
  private dragging = false;

  protected readonly projects: readonly PortfolioProject[] = [
    { number: '01', client: 'ENVO Chat · Home', category: 'WORKSPACE OVERVIEW', headline: 'Your team, all in one place.', description: 'Start with a calm workspace home for teams, conversations, and quick actions.', image: '/8.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '02', client: 'ENVO Chat · Channel', category: 'TEAM CHANNELS', headline: 'Keep the whole team in sync.', description: 'Share project updates, code links, files, and quick voice notes in one channel.', image: '/6.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '03', client: 'ENVO Chat · Direct', category: 'DIRECT MESSAGES', headline: 'Make every conversation count.', description: 'A focused one-to-one chat with presence, pinned details, and file sharing.', image: '/2.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '04', client: 'ENVO Chat · Profile', category: 'PEOPLE & CONTEXT', headline: 'Know who you’re working with.', description: 'Find profile details, shared notes, and team context without leaving the chat.', image: '/7.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '05', client: 'ENVO Chat · Inbox', category: 'MESSAGES & MENTIONS', headline: 'Nothing important slips by.', description: 'A clear inbox brings messages, mentions, and recent activity into focus.', image: '/4.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '06', client: 'ENVO Chat · Settings', category: 'WORKSPACE SETTINGS', headline: 'Make your workspace yours.', description: 'Simple profile, appearance, and availability controls for every teammate.', image: '/1.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '07', client: 'ENVO Chat · Moderation', category: 'CHANNEL MODERATION', headline: 'Clear controls for shared spaces.', description: 'Archive, manage, and protect channels with thoughtful admin controls.', image: '/5.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '08', client: 'ENVO Chat · Video', category: 'VIDEO & COLLABORATION', headline: 'Face-to-face, without the friction.', description: 'Move from a quick message to a video conversation in a single tap.', image: '/3.jpeg', imagePosition: 'center 50%', kind: 'chat' },
  ];

  protected move(direction: -1 | 1): void {
    const next = Math.max(0, Math.min(this.projects.length - 1, this.activeProject + direction));
    if (this.embedded) {
      this.activeProject = next;
      this.selectedIndexChange.emit(next);
      return;
    }
    const track = this.host.nativeElement.querySelector<HTMLElement>('.portfolio__track');
    const cards = track?.querySelectorAll<HTMLElement>('.portfolio-card');
    if (!track || !cards?.length) return;
    this.activeProject = next;
    const trackBounds = track.getBoundingClientRect();
    const cardBounds = cards[this.activeProject].getBoundingClientRect();
    const cardCenter = cardBounds.left + cardBounds.width / 2;
    const trackCenter = trackBounds.left + track.clientWidth / 2;
    const targetScroll = Math.max(0, Math.min(track.scrollWidth - track.clientWidth, track.scrollLeft + cardCenter - trackCenter));
    track.scrollTo({ left: targetScroll, behavior: 'smooth' });
  }

  protected selectProject(index: number): void {
    this.activeProject = Math.max(0, Math.min(this.projects.length - 1, index));
    this.selectedIndexChange.emit(this.activeProject);
  }

  protected startDrag(event: PointerEvent): void {
    const track = event.currentTarget as HTMLElement;
    if (event.pointerType === 'touch' || (event.target as HTMLElement).closest('button')) return;
    this.dragging = true;
    this.dragStartX = event.clientX;
    this.dragStartScroll = track.scrollLeft;
    track.classList.add('is-dragging');
    track.setPointerCapture(event.pointerId);
  }

  protected drag(event: PointerEvent): void {
    if (!this.dragging) return;
    const track = event.currentTarget as HTMLElement;
    track.scrollLeft = this.dragStartScroll - (event.clientX - this.dragStartX) * 1.15;
  }

  protected stopDrag(): void {
    if (!this.dragging) return;
    this.dragging = false;
    this.host.nativeElement.querySelector('.portfolio__track')?.classList.remove('is-dragging');
  }

  protected updateActiveProject(event: Event): void {
    const track = event.currentTarget as HTMLElement;
    if (track.scrollWidth <= track.clientWidth) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearestIndex = this.activeProject;
    let nearestDistance = Number.POSITIVE_INFINITY;
    track.querySelectorAll<HTMLElement>('.portfolio-card').forEach((card, index) => {
      const bounds = card.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - center);
      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });
    if (nearestIndex !== this.activeProject) this.activeProject = nearestIndex;
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.move(1);
    else if (event.key === 'ArrowLeft') this.move(-1);
    else return;
    event.preventDefault();
  }
}
