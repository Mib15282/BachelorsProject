import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { InvitationData } from '../data/invitation-data';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class InviteService {

  private readonly http    = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/invitations`;

  currentInvite: InvitationData = this.emptyInvite();
  savedInvites:  InvitationData[] = [];

  /* ─────────────── LISTA ─────────────── */
  list$(): Observable<InvitationData[]> {
    return this.http.get<InvitationData[]>(this.baseUrl).pipe(
      tap(invites => {
        invites.forEach(i => i.eventDate = new Date(i.eventDate));
        this.savedInvites = invites;
      })
    );
  }

  /* ─────────────── CREATE ─────────────── */
  save(invite: InvitationData): Observable<InvitationData> {

    /** elimină orice urmă de id înainte de POST */
    const { id, ...rest } = invite;
    const payload = {
      ...rest,
      eventDate: this.toLocalDateString(invite.eventDate)
    };

    return this.http.post<InvitationData>(this.baseUrl, payload).pipe(
      tap(saved => {
        saved.eventDate = new Date(saved.eventDate);
        this.savedInvites.push(saved);
      })
    );
  }

  /* ─────────────── READ ONE ─────────────── */
  get(id: number) {
    return this.http.get<InvitationData>(`${this.baseUrl}/${id}`).pipe(
      tap(inv => (inv.eventDate = new Date(inv.eventDate)))
    );
  }

  /* ─────────────── UPDATE ─────────────── */
  update(invite: InvitationData) {
    const payload = {
      ...invite,
      eventDate: this.toLocalDateString(invite.eventDate)
    };

    return this.http.put<InvitationData>(`${this.baseUrl}/${invite.id}`, payload).pipe(
      tap(updated => {
        updated.eventDate = new Date(updated.eventDate);
        const idx = this.savedInvites.findIndex(i => i.id === updated.id);
        if (idx > -1) this.savedInvites[idx] = updated;
      })
    );
  }

  /* ─────────────── DELETE ─────────────── */
  delete(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => this.savedInvites =
        this.savedInvites.filter(i => i.id !== id))
    );
  }

  /* ─────────────── UTILS ─────────────── */
  resetCurrent() { this.currentInvite = this.emptyInvite(); }

  private emptyInvite(): InvitationData {
    return {
      inviteList: [],
      templateUrl: '',
      text: '',
      eventDate: new Date()
      // ❌ fără id
    };
  }

  private toLocalDateString(date: Date | string) {
    if (typeof date === 'string') return date;
    if (date instanceof Date && !isNaN(date.getTime()))
      return date.toISOString().split('T')[0];
    throw new Error('Invalid date format in eventDate');
  }
}
