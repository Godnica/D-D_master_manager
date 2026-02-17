import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, Validators } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { AwardComponent } from './award.component';

describe('AwardComponent', () => {
  let component: AwardComponent;
  let fixture: ComponentFixture<AwardComponent>;
  let fb: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AwardComponent, NoopAnimationsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AwardComponent);
    component = fixture.componentInstance;
    fb = TestBed.inject(FormBuilder);
  });

  it('renders award description in view mode', () => {
    component.award = { description: 'Il personaggio ottiene accesso segreto.' };
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Il personaggio ottiene accesso segreto.');
  });

  it('enables optional editor sections only when requested', () => {
    component.editable = true;
    component.formGroup = fb.group({
      description: ['', Validators.required],
      rewardedAchievements: [[]],
      rewardedBonusMalus: [[]]
    });

    fixture.detectChanges();
    expect(component.showRewardedAchievements).toBeFalse();
    expect(component.showRewardedBonusMalus).toBeFalse();

    component.addRewardedAchievements();
    component.addRewardedBonusMalus();
    fixture.detectChanges();

    expect(component.showRewardedAchievements).toBeTrue();
    expect(component.showRewardedBonusMalus).toBeTrue();
  });
});
