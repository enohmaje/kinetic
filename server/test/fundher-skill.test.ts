import { describe, expect, it } from 'vitest';
import { builtinSkills, findSkill } from '../src/agent/skills.ts';

describe('FUNDHER Million Dollar Book Wall outreach skill', () => {
  it('is discoverable as a built-in Kinetic playbook', () => {
    const skill = builtinSkills().find((item) => item.name === 'fundher-book-wall-outreach');
    expect(skill).toBeTruthy();
    expect(skill?.description).toContain('international-only brand targeting');
  });

  it('keeps the campaign rules explicit and separate from Swely reader acquisition', () => {
    const skill = builtinSkills().find((item) => item.name === 'fundher-book-wall-outreach')!;
    expect(skill.body).toContain('No Nigerian brands');
    expect(skill.body).toContain('$100');
    expect(skill.body).toContain('Under 100 words');
    expect(skill.body).toContain('Never launch, resume, send a test email');
    expect(skill.body).toContain('must not be used for Swely reader acquisition');
    expect(skill.body).toContain('Never claim that a batch reached 100 million brands');
  });
});
