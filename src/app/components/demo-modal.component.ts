import {
  ChangeDetectionStrategy, Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, OnInit, Output, ViewChild, signal
} from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { DemoType } from '../data/portfolio.data';

interface Track {
  n: string;
  title: string;
  len: string;
  secs: number;
  locked: boolean;
}

/** Small interactive samples of two projects. Everything in here is made-up sample data. */
@Component({
  selector: 'app-demo-modal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIf, NgFor],
  template: `
    <div class="modal-back" (click)="closed.emit()">
      <div class="modal" role="dialog" aria-modal="true" [attr.aria-label]="type === 'ott' ? 'Studio platform sample' : 'Gate console sample'" (click)="$event.stopPropagation()">
        <header class="modal-head">
          <div>
            <h3>{{ type === 'ott' ? 'Studio platform: album player' : 'Community portal: gate console' }}</h3>
            <p class="sample">Sample data. Not real customers or events.</p>
          </div>
          <button #closeBtn type="button" class="modal-x" (click)="closed.emit()" aria-label="Close sample">×</button>
        </header>

        <div *ngIf="type === 'ott'" class="demo">
          <div class="seg" role="group" aria-label="Who is looking">
            <button type="button" [class.on]="view() === 'client'" (click)="setView('client')">Client view</button>
            <button type="button" [class.on]="view() === 'admin'" (click)="setView('admin')">Studio view</button>
          </div>
          <div class="screen">
            <div class="screen-art" aria-hidden="true"><span>{{ current().title }}</span></div>
            <div class="bar"><i [style.width.%]="pct()"></i></div>
            <div class="screen-ctl">
              <button type="button" class="btn btn-small" (click)="toggle()">{{ playing() ? 'Pause' : 'Play' }}</button>
              <span>{{ clock() }} / {{ current().len }}</span>
            </div>
          </div>
          <ul class="tracks">
            <li *ngFor="let t of tracks; let i = index" [class.on]="i === idx()">
              <button type="button" (click)="pick(i)" [disabled]="t.locked && view() === 'client'">
                <b>{{ t.n }}</b> {{ t.title }} <em>{{ t.len }}</em>
                <small *ngIf="t.locked && view() === 'client'">Locked</small>
                <small *ngIf="view() === 'admin'">{{ t.locked ? 'Premium' : 'Included' }}</small>
              </button>
            </li>
          </ul>
          <p class="hint">Studio view shows which albums are premium. Client view hides what a client has not been given.</p>
        </div>

        <div *ngIf="type === 'webrtc'" class="demo">
          <div class="call">
            <div class="call-tile"><b>Gate</b><span>Security desk</span></div>
            <div class="call-tile me"><b>Flat 402</b><span>{{ muted() ? 'Muted' : 'Speaking' }}</span></div>
          </div>
          <p class="call-time">Call time {{ callClock() }}</p>
          <div class="call-actions">
            <button type="button" class="btn btn-ghost btn-small" (click)="muted.set(!muted())">{{ muted() ? 'Unmute' : 'Mute' }}</button>
            <button type="button" class="btn btn-small" (click)="approved.set(true)" [disabled]="approved()">{{ approved() ? 'Approved' : 'Approve gate pass' }}</button>
          </div>
          <p class="pass" *ngIf="approved()">Gate pass GP-SAMPLE approved for Flat 402. The gate is notified.</p>
        </div>
      </div>
    </div>
  `
})
export class DemoModalComponent implements OnInit, OnDestroy {
  @Input() type: DemoType = 'ott';
  @Output() closed = new EventEmitter<void>();
  @ViewChild('closeBtn') closeBtn?: ElementRef<HTMLButtonElement>;

  readonly view = signal<'client' | 'admin'>('client');
  readonly idx = signal(0);
  readonly playing = signal(false);
  readonly elapsed = signal(0);
  readonly muted = signal(false);
  readonly approved = signal(false);
  readonly callSecs = signal(0);

  readonly tracks: Track[] = [
    { n: '01', title: 'Highlight reel', len: '04:15', secs: 255, locked: false },
    { n: '02', title: 'Stage and music night', len: '12:40', secs: 760, locked: false },
    { n: '03', title: 'Main ceremony', len: '18:50', secs: 1130, locked: true },
    { n: '04', title: 'Reception finale', len: '09:30', secs: 570, locked: true }
  ];

  private timer: ReturnType<typeof setInterval> | null = null;
  private focusTimer: ReturnType<typeof setTimeout> | null = null;
  private prevFocus: HTMLElement | null = null;

  ngOnInit(): void {
    this.prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.timer = setInterval(() => {
      if (this.playing()) {
        const next = Math.min(this.current().secs, this.elapsed() + 5);
        this.elapsed.set(next);
        if (next >= this.current().secs) this.playing.set(false);
      }
      if (this.type === 'webrtc') this.callSecs.update((v) => v + 1);
    }, 1000);
    this.focusTimer = setTimeout(() => this.closeBtn?.nativeElement.focus(), 0);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
    if (this.focusTimer) clearTimeout(this.focusTimer);
    this.prevFocus?.focus?.();
  }

  setView(next: 'client' | 'admin'): void {
    this.view.set(next);
    if (next === 'client' && this.current().locked) {
      this.idx.set(0);
      this.elapsed.set(0);
      this.playing.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEsc(): void {
    this.closed.emit();
  }

  current(): Track {
    return this.tracks[this.idx()];
  }
  pct(): number {
    return (this.elapsed() / this.current().secs) * 100;
  }
  clock(): string {
    return this.fmt(this.elapsed());
  }
  callClock(): string {
    return this.fmt(this.callSecs());
  }
  toggle(): void {
    if (this.elapsed() >= this.current().secs) this.elapsed.set(0);
    this.playing.set(!this.playing());
  }
  pick(i: number): void {
    this.idx.set(i);
    this.elapsed.set(0);
    this.playing.set(true);
  }
  private fmt(s: number): string {
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
}
