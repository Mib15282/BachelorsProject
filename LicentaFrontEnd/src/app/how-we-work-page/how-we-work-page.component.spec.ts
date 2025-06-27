import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowWeWorkPageComponent } from './how-we-work-page.component';

describe('HowWeWorkPageComponent', () => {
  let component: HowWeWorkPageComponent;
  let fixture: ComponentFixture<HowWeWorkPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowWeWorkPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowWeWorkPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
