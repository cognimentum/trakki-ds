import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Segment, SegmentedControl, SegmentInput } from './segmented-control';

@Component({
  imports: [SegmentedControl, Segment, SegmentInput],
  template: `
    <ttc-segmented-control label="Group by">
      <ttc-segment id="type"><input type="radio" ttcSegment name="group" value="type" checked /> By type</ttc-segment>
      <ttc-segment id="line"><input type="radio" ttcSegment name="group" value="line" /> By line</ttc-segment>
    </ttc-segmented-control>
    <ttc-segmented-control label="Sort">
      <ttc-segment><input type="radio" ttcSegment name="sort" checked /> Newest</ttc-segment>
    </ttc-segmented-control>`,
})
class Host {}

describe('SegmentedControl', () => {
  let fixture: ComponentFixture<Host>;
  const q = <T extends Element>(sel: string) => fixture.nativeElement.querySelector(sel) as T;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('is a radio group named by its label', () => {
    const group = q('ttc-segmented-control');
    expect(group.getAttribute('role')).toBe('radiogroup');
    const label = fixture.nativeElement.querySelector(`#${group.getAttribute('aria-labelledby')}`);
    expect(label?.textContent?.trim()).toBe('Group by');
  });

  it('gives each group its own label id', () => {
    const [a, b] = fixture.nativeElement.querySelectorAll('ttc-segmented-control');
    expect(a.getAttribute('aria-labelledby')).not.toBe(b.getAttribute('aria-labelledby'));
  });

  it('projects native radios, named by their segment text', () => {
    const input = q<HTMLInputElement>('#line input');
    expect(input.classList).toContain('ttc-segment__input');
    expect(q('#line label')?.contains(input)).toBe(true);
    expect(q('#line .ttc-segment__pill').textContent?.trim()).toBe('By line');
  });

  it('chooses exactly one: clicking a segment selects it', () => {
    const [type, line] = [q<HTMLInputElement>('#type input'), q<HTMLInputElement>('#line input')];
    expect(type.checked).toBe(true);
    q<HTMLElement>('#line .ttc-segment__pill').click();
    expect(line.checked).toBe(true);
    expect(type.checked).toBe(false);
  });
});
