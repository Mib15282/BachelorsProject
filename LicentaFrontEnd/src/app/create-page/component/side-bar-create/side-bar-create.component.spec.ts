import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SideBarCreateComponent } from './side-bar-create.component';

describe('SideBarCreateComponent', () => {
  let component: SideBarCreateComponent;
  let fixture: ComponentFixture<SideBarCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideBarCreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SideBarCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
