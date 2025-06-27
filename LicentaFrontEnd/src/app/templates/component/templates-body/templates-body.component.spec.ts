import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplatesBodyComponent } from './templates-body.component';

describe('TemplatesBodyComponent', () => {
  let component: TemplatesBodyComponent;
  let fixture: ComponentFixture<TemplatesBodyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplatesBodyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplatesBodyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
