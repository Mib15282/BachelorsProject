import {
  Pipe, PipeTransform,
  ChangeDetectorRef, NgZone, OnDestroy
} from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Pipe({
  name: 'timeRemaining',
  pure: false            
})
export class TimeRemainingPipe implements PipeTransform, OnDestroy {

  private target!: Date;           
  private display = '';           
  private sub?: Subscription;

  constructor(
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  transform(value: Date | string | null): string {
    if (!value) { return ''; }

    const newTarget = new Date(value);
    if (this.target?.getTime() !== newTarget.getTime()) {
      this.target = newTarget;
      this.startTimer();
      this.compute();            
    }
    return this.display;
  }

  
  private startTimer() {
    this.stopTimer();
    this.zone.runOutsideAngular(() => {
      this.sub = interval(1000).subscribe(() => {
        this.compute();
        this.zone.run(() => this.cdr.markForCheck());
      });
    });
  }

  private compute() {
    const diff = this.target.getTime() - Date.now();
    if (diff <= 0) {
      this.display = 'Event started';
      this.stopTimer();
      return;
    }
    const s  = Math.floor( diff / 1000) % 60;
    const m  = Math.floor( diff / 60000) % 60;
    const h  = Math.floor( diff / 3_600_000) % 24;
    const d  = Math.floor( diff / 86_400_000);

    this.display = `${d}d ${h}h ${m}m ${s}s`;
  }

  private stopTimer() {
    this.sub?.unsubscribe();
    this.sub = undefined;
  }

  ngOnDestroy() { this.stopTimer(); }
}
