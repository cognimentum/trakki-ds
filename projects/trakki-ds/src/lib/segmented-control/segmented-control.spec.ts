import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Segment, SegmentedControl, SegmentInput } from './segmented-control';

@Component({
  imports: [SegmentedControl, Segment, SegmentInput],
  template: `
    <trakki-segmented-control label="Group by">
      <trakki-segment id="type"><input type="radio" trakkiSegment name="group" value="type" checked /> By type</trakki-segment>
      <trakki-segment id="line"><input type="radio" trakkiSegment name="group" value="line" /> By line</trakki-segment>
    </trakki-segmented-control>
    <trakki-segmented-control label="Sort">
      <trakki-segment><input type="radio" trakkiSegment name="sort" checked /> Newest</trakki-segment>
    </trakki-segmented-control>`,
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
    const group = q('trakki-segmented-control');
    expect(group.getAttribute('role')).toBe('radiogroup');
    const label = fixture.nativeElement.querySelector(`#${group.getAttribute('aria-labelledby')}`);
    expect(label?.textContent?.trim()).toBe('Group by');
  });

  it('gives each group its own label id', () => {
    const [a, b] = fixture.nativeElement.querySelectorAll('trakki-segmented-control');
    expect(a.getAttribute('aria-labelledby')).not.toBe(b.getAttribute('aria-labelledby'));
  });

  it('projects native radios, named by their segment text', () => {
    const input = q<HTMLInputElement>('#line input');
    expect(input.classList).toContain('trakki-segment__input');
    expect(q('#line label')?.contains(input)).toBe(true);
    expect(q('#line .trakki-segment__pill').textContent?.trim()).toBe('By line');
  });

  it('chooses exactly one: clicking a segment selects it', () => {
    const [type, line] = [q<HTMLInputElement>('#type input'), q<HTMLInputElement>('#line input')];
    expect(type.checked).toBe(true);
    q<HTMLElement>('#line .trakki-segment__pill').click();
    expect(line.checked).toBe(true);
    expect(type.checked).toBe(false);
  });
});
