/** Content model. Mirrors section 11 of the spec: Capability, UseCase, Dependency, PolicyRule, Evidence, Demo. */

export type Domain = 'understand' | 'write' | 'meet' | 'data' | 'share' | 'automate'
export type Audience = 'employee' | 'manager' | 'lead' | 'admin'
/** Three learning tracks: add to Office, work in both, replace one tool or process. */
export type Track = 'add' | 'combine' | 'replace'
export type Env = 'local' | 'm365' | 'mixed' | 'unsure'

/** Every status supports at least yes / no / unknown, with a date and a source (spec §11). */
export type Tri = 'yes' | 'no' | 'unknown'
export type ProductStage = 'ga' | 'rolling' | 'beta' | 'preview' | 'retiring' | 'unknown'
export type HebrewState = 'documented' | 'partial' | 'not-verified' | 'not-listed' | 'unknown'
/** Policy permission from the organisational profile. Never inferred from the vendor site. */
export type PolicyState = 'approved' | 'learning' | 'restricted' | 'unknown'

export interface Capability {
  id: string
  name: string
  /** Former and alternative names, kept as search terms (F12). */
  aliases: string[]
  vendor: 'Google' | 'צד שלישי'
  stage: ProductStage
  /** Licence: does the edition in the profile include it. */
  license: Tri
  licenseNote: string
  hebrew: HebrewState
  hebrewNote: string
  /** Services this capability depends on (F05). */
  dependsOn?: string[]
  sources: string[]
}

export interface UseCase {
  id: string
  title: string
  domain: Domain
  audience: Audience[]
  /** Short description of the candidate tool and path, as in the spec catalogue. */
  toolLine: string
  capabilities: string[]
  track: Track
  /** 1 = start today, 2 = needs some setup, 3 = project. */
  ease: 1 | 2 | 3
  minutes: number
  problem: string
  when: string
  input: string
  steps: string[]
  output: string
  check: string
  office: string
  limits: string
  /** What is copied, what syncs, where the output lives (F09). Required for combine / replace. */
  sourceOfTruth?: string
  /** Replacement that a macro, Power Query, legal document or add-on blocks (F08). */
  replaceSensitive?: boolean
  /** Output formats the use case changes (F01). */
  changesFormat?: ('word' | 'excel' | 'ppt')[]
  /** Needs Microsoft 365 cloud (OneDrive / SharePoint Online). */
  needsM365?: boolean
  team?: ('solo' | 'team' | 'units' | 'external')[]
  demo?: string
  video?: string
  sources: string[]
  /** Execution identity, error handling and maintenance owner: mandatory for automation recipes. */
  recipe?: { identity: string; errors: string; owner: string }
}

export interface Source {
  id: string
  title: string
  publisher: string
  url: string | null
  date?: string
  claim: string
}
