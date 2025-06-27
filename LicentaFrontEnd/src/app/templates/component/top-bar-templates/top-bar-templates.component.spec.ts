import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopBarTemplatesComponent } from './top-bar-templates.component';

describe('TopBarTemplatesComponent', () => {
  let component: TopBarTemplatesComponent;
  let fixture: ComponentFixture<TopBarTemplatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopBarTemplatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopBarTemplatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
