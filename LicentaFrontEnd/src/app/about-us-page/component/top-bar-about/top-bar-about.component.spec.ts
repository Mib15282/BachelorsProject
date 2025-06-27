import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopBarAboutComponent } from './top-bar-about.component';

describe('TopBarAboutComponent', () => {
  let component: TopBarAboutComponent;
  let fixture: ComponentFixture<TopBarAboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopBarAboutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopBarAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
