import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopBarHowComponent } from './top-bar-how.component';

describe('TopBarHowComponent', () => {
  let component: TopBarHowComponent;
  let fixture: ComponentFixture<TopBarHowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopBarHowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopBarHowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
