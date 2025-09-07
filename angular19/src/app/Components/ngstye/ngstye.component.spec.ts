import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgstyeComponent } from './ngstye.component';

describe('NgstyeComponent', () => {
  let component: NgstyeComponent;
  let fixture: ComponentFixture<NgstyeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgstyeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgstyeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
