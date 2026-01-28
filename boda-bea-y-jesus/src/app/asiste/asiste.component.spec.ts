import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsisteComponent } from './asiste.component';

describe('AsisteComponent', () => {
  let component: AsisteComponent;
  let fixture: ComponentFixture<AsisteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AsisteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AsisteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
