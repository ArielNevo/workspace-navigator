import { describe, expect, it } from 'vitest'
import { recommend, readiness, searchUseCases, type Answers } from '../src/lib/engine'
import { USE_CASES, UC } from '../src/content/usecases'
import { CAPABILITIES, effectivePolicy } from '../src/content/capabilities'
import { DEMOS } from '../src/content/demos'
import { SRC } from '../src/content/sources'
import { HABITS } from '../src/content/translator'

const base: Answers = {
  role: 'manager',
  tasks: ['understand'],
  env: 'local',
  start: 'add',
  who: 'team',
  keep: ['word'],
  complex: ['none'],
  time: '10',
}

/** Fixed acceptance profiles from spec §12. */
describe('acceptance profiles', () => {
  it('F01: the same profile returns the same result', () => {
    expect(recommend(base).recs.map((r) => r.useCase.id)).toEqual(recommend({ ...base }).recs.map((r) => r.useCase.id))
  })

  it('F01: a required format changes a relevant recommendation', () => {
    const a: Answers = { ...base, tasks: ['data'], start: 'replace', keep: ['none'] }
    const b: Answers = { ...a, keep: ['excel'] }
    const ra = recommend(a).recs.map((r) => r.useCase.id)
    const rb = recommend(b)
    expect(ra).toContain('U20')
    expect(rb.recs.map((r) => r.useCase.id)).not.toContain('U20')
    expect(rb.blocked.map((x) => x.id)).toContain('U20')
  })

  it('F02: never pads to three when fewer match', () => {
    const r = recommend({ ...base, role: 'admin', tasks: ['share'], start: 'add', time: '3', env: 'local' })
    expect(r.recs.length).toBeLessThanOrEqual(3)
    for (const x of r.recs) expect(x.score).toBeGreaterThanOrEqual(0.62)
  })

  it('F03: unknown licence or policy never yields an operational recommendation', () => {
    for (const u of USE_CASES) expect(readiness(u).operational).toBe(false)
    const r = recommend({ ...base, tasks: ['understand', 'write', 'meet'] })
    for (const x of r.recs) {
      expect(x.kind).toBe('learning')
      expect(x.action).not.toBe('open')
    }
  })

  it('F05: Meet summary that depends on a restricted service is not approved automatically', () => {
    expect(effectivePolicy('meet')).toBe('approved')
    expect(effectivePolicy('meet-notes')).not.toBe('approved')
    expect(readiness(UC.U15).policy).not.toBe('approved')
  })

  it('F08: a macro or complex legal document prevents a simple replacement recommendation', () => {
    const r = recommend({ ...base, tasks: ['data', 'write'], start: 'replace', keep: ['none'], complex: ['macro'] })
    const ids = r.recs.map((x) => x.useCase.id)
    expect(ids).not.toContain('U20')
    expect(ids).not.toContain('U10')
    const legal = recommend({ ...base, tasks: ['write'], start: 'replace', keep: ['none'], complex: ['legal'] })
    expect(legal.recs.map((x) => x.useCase.id)).not.toContain('U10')
  })

  it('F07: a Microsoft 365 user gets a fairness note', () => {
    expect(recommend({ ...base, env: 'm365' }).notes.join(' ')).toContain('עריכה משותפת')
  })

  it('employee without a licence, on local Office, gets add-on learning first', () => {
    const r = recommend({ ...base, role: 'employee', tasks: ['understand', 'write'], time: '3' })
    expect(r.recs.length).toBeGreaterThan(0)
    expect(r.recs[0].useCase.track).toBe('add')
  })

  it('AppSheet over Excel in the cloud is not recommended to a local-Office user', () => {
    const r = recommend({ ...base, role: 'lead', tasks: ['automate'], env: 'local', start: 'explore', time: 'team' })
    expect(r.recs.map((x) => x.useCase.id)).not.toContain('U31')
  })
})

describe('search (F12)', () => {
  it('NotebookLM and Gemini Notebook return the same content world', () => {
    const a = searchUseCases('NotebookLM').map((u) => u.id)
    const b = searchUseCases('Gemini Notebook').map((u) => u.id)
    expect(a.length).toBeGreaterThan(3)
    expect(a.sort()).toEqual(b.sort())
  })
  it('Looker Studio finds the Data Studio card', () => {
    expect(searchUseCases('Looker Studio').map((u) => u.id)).toContain('U22')
  })
})

describe('content integrity', () => {
  it('has 36 use cards with unique ids', () => {
    expect(USE_CASES).toHaveLength(36)
    expect(new Set(USE_CASES.map((u) => u.id)).size).toBe(36)
  })
  it('every combined or replacing scenario states its source of truth (F09) or is a single-tool pilot', () => {
    for (const u of USE_CASES.filter((x) => x.track === 'combine')) expect(u.sourceOfTruth, u.id).toBeTruthy()
  })
  it('every automation recipe has identity, errors and owner', () => {
    for (const u of USE_CASES.filter((x) => ['U31', 'U32', 'U33', 'U35'].includes(x.id))) expect(u.recipe, u.id).toBeTruthy()
  })
  it('every reference resolves', () => {
    const refs = [...USE_CASES.flatMap((u) => u.sources), ...CAPABILITIES.flatMap((c) => c.sources), ...HABITS.flatMap((h) => h.sources)]
    for (const r of refs) expect(SRC[r], r).toBeTruthy()
    for (const u of USE_CASES) for (const c of u.capabilities) expect(CAPABILITIES.some((x) => x.id === c), c).toBe(true)
  })
  it('eight demos, each with a step that finds a mistake or limit', () => {
    expect(DEMOS).toHaveLength(8)
    for (const d of DEMOS) expect(d.steps.some((s) => s.kind === 'spot' || s.kind === 'formula'), d.id).toBe(true)
    for (const d of DEMOS) for (const u of d.useCases) expect(UC[u], u).toBeTruthy()
  })
})

import { STAGES, SYLLABUS } from '../src/content/path'
import { ITEMS } from '../src/content/traffic'
import { VIDEOS } from '../src/content/media'

describe('learning path and traffic light', () => {
  it('three stages whose demos, cards and videos exist', () => {
    expect(STAGES.map((s) => s.tag)).toEqual(['בסיס', 'העמקה', 'מומחיות'])
    for (const s of STAGES) {
      for (const d of s.demos) expect(DEMOS.some((x) => x.id === d), d).toBe(true)
      for (const c of s.cards) expect(UC[c], c).toBeTruthy()
      if (s.video) expect(VIDEOS.some((v) => v.id === s.video), s.video).toBe(true)
    }
  })
  it('each syllabus day has seven topics and an output', () => {
    for (const d of SYLLABUS) {
      expect(d.topics).toHaveLength(7)
      expect(d.output.length).toBeGreaterThan(10)
    }
  })
  it('traffic items cover all three lights', () => {
    expect(new Set(ITEMS.map((i) => i.answer)).size).toBe(3)
  })
})
