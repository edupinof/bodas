import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LanzaroteComponent } from './lanzarote.component';

describe('LanzaroteComponent', () => {
  let component: LanzaroteComponent;
  let fixture: ComponentFixture<LanzaroteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LanzaroteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LanzaroteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
