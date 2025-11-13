import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MineTruck } from './mine-truck';

describe('MineTruck', () => {
  let component: MineTruck;
  let fixture: ComponentFixture<MineTruck>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MineTruck]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MineTruck);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
