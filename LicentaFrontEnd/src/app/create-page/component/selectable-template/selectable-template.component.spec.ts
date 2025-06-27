import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectableTemplateComponent } from './selectable-template.component';

describe('SelectableTemplateComponent', () => {
  let component: SelectableTemplateComponent;
  let fixture: ComponentFixture<SelectableTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectableTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectableTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
