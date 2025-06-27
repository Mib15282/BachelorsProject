import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CratedInviteComponent } from './crated-invite.component';

describe('CratedInviteComponent', () => {
  let component: CratedInviteComponent;
  let fixture: ComponentFixture<CratedInviteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CratedInviteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CratedInviteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
