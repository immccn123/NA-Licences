import { describe, expect, it } from 'vitest';
import {
	ALL_LICENSES,
	ALL_LICENSE_IDS,
	LICENSE_PRESETS,
	LICENSE_TEXT_REVISION,
	formatLicenseId,
	generateLicense,
	parseLicenseId
} from './index';

describe('NA0 License Engine', () => {
	it('enumerates exactly 144 unique valid combinations', () => {
		expect(ALL_LICENSES).toHaveLength(144);
		expect(new Set(ALL_LICENSE_IDS).size).toBe(144);
	});

	it('round-trips every canonical ID through parseLicenseId and formatLicenseId', () => {
		for (const { id, config } of ALL_LICENSES) {
			expect(id.startsWith('NA0-')).toBe(true);
			const parsed = parseLicenseId(id);
			expect(parsed).toEqual(config);
			expect(formatLicenseId(parsed!)).toBe(id);
		}
	});

	it('rejects malformed or non-canonical IDs', () => {
		expect(parseLicenseId('NA1-P-S1')).toBeNull();
		expect(parseLicenseId('NA0-X-S1')).toBeNull();
		expect(parseLicenseId('NA0-P-S4')).toBeNull();
		expect(parseLicenseId('NA0-P-S1-CO-PT')).toBeNull();
		expect(parseLicenseId('NA0-P-S1-PT-PT')).toBeNull();
		expect(parseLicenseId('')).toBeNull();
	});

	it('matches all curated presets accurately', () => {
		for (const preset of LICENSE_PRESETS) {
			expect(formatLicenseId(preset.config)).toBe(preset.id);
			expect(parseLicenseId(preset.id)).toEqual(preset.config);
		}
	});

	it('generates consistent section numbering, cross-references, and legal safeguards for all 144 licenses', () => {
		for (const { id, config } of ALL_LICENSES) {
			const license = generateLicense(config, { year: '2026', holder: 'Example Org' });
			expect(license.id).toBe(id);
			expect(license.spdxRef).toBe(`LicenseRef-${id}`);
			expect(license.textRevision).toBe(LICENSE_TEXT_REVISION);
			expect(license.fullText).toContain(`Text Revision: ${LICENSE_TEXT_REVISION}`);
			expect(license.fullText).toContain('Copyright (c) 2026 Example Org');

			// Consecutive numbering 1..N
			license.sections.forEach((sec, idx) => {
				expect(sec.number).toBe(idx + 1);
			});

			const defSec = license.sections[0];
			const condSec = license.sections.find((s) => s.key === 'conditions')!;
			const termSec = license.sections.find((s) => s.key === 'termination')!;
			const discSec = license.sections.find((s) => s.key === 'disclaimer')!;
			const sevSec = license.sections.find((s) => s.key === 'severability')!;

			const norm = (s: string) => s.replace(/\s+/g, ' ');
			const defNorm = norm(defSec.body);
			const condNorm = norm(condSec.body);
			const termNorm = norm(termSec.body);
			const discNorm = norm(discSec.body);
			const sevNorm = norm(sevSec.body);

			// Core definitions unified across all 144 variants (You, Control, uniform Work, Deemed Transfer, multi-criterion Cessation Date)
			expect(defNorm).toContain('"You" (or "Your") means an individual or legal entity');
			expect(defNorm).toContain('The eligibility and compliance of each such person or entity shall be assessed separately');
			expect(defNorm).toContain('"Control" means the possession, directly or indirectly');
			expect(defNorm).toContain('Customary minority-investor protections shall not, by themselves, constitute Control');
			expect(defNorm).toContain('research papers, technical prose, benchmarks, datasets, model weights, prompts, configurations');
			expect(defNorm).toContain('involving Anthropic, PBC or its relevant successors');
			expect(defNorm).toContain('"Deemed Transfer" means transmitting, uploading, submitting, or otherwise providing any copy or any portion of the Work or any Derivative Work for automated processing by an Excluded Entity');
			expect(defNorm).not.toContain('"Deemed Transfer" means knowingly');
			expect(defNorm).toContain('routing, transmitting, or submitting any copy or any portion of the Work or a Derivative Work to a model or service provided by an Excluded Entity');
			expect(defNorm).toContain('A commitment to forget a disclosure shall not constitute authorization to receive it.');
			expect(defNorm).toContain('merely installing or possessing a developer tool without using it to read, transmit, or process');
			expect(defNorm).toContain('Where multiple disqualifying criteria apply, the Cessation Date shall be the latest of the dates');

			// P0-2: S1, S2, S3 all explicitly include Automated Systems, Crawlers & AI Pipelines
			expect(defNorm).toContain('(d) Automated Systems, Crawlers & AI Pipelines');
			expect(defNorm).toContain('ClaudeBot');
			expect(defNorm).toContain('CESSATION DATE:');

			// P0-1: S2 & S3 split Capital Ties into (e) and exempt rank-and-file investor employees
			if (config.scope === 'S2' || config.scope === 'S3') {
				expect(defNorm).toContain('(e) Capital Ties & Investors');
				expect(defNorm).toContain('described solely in (e) (and not in (a) or (b))');
			}

			// P1-8: S3 customer personnel requires Knowledge, operation-level indirect use, account-loss fallback, and multi-model routing
			if (config.scope === 'S3') {
				expect(defNorm).toContain('(h) Direct Customers, Users, & Subscribers (and Knowing Personnel)');
				expect(defNorm).toContain('with Knowledge that the relevant operation uses, invokes, routes requests to, or otherwise relies upon');
				expect(defNorm).toContain('enterprise customer described in (h) who has no Knowledge');
				expect(defNorm).toContain('solely as personnel of a direct enterprise customer');
				expect(defNorm).toContain('An account shall be considered deactivated where the individual has permanently lost access');
				expect(defNorm).toContain('Where no such account, API key, or integration exists, the date specified in (A) shall be the Cessation Date');
				expect(defNorm).toContain('Where no such subscription or configuration exists, the date specified in (A) shall be the Cessation Date');
				expect(defNorm).toContain('disabling all Anthropic model routing');
			}

			// Cooling-Off references exact scope last letter
			const expectedLastLetter = config.scope === 'S1' ? 'e' : config.scope === 'S2' ? 'h' : 'j';
			if (config.coolingOff) {
				expect(defNorm).toContain(`criteria (a) through (${expectedLastLetter})`);
				expect(defNorm).toContain('applicable Cessation Date');
				expect(termNorm).toContain('Cooling-Off Period');
			} else {
				expect(defNorm).not.toContain('COOLING-OFF PERIOD');
			}

			// P0-4: Patent section scope bounded & cross-references accurate
			if (config.patents) {
				const patSec = license.sections.find((s) => s.key === 'patents')!;
				expect(patSec).toBeDefined();
				const patNorm = norm(patSec.body);
				expect(patNorm).toContain('as distributed by the copyright holder');
				expect(patNorm).toContain('does NOT extend to any patent claims infringed solely as a result of subsequent third-party modifications');
				expect(condNorm).toContain('Sections 2 and 3');
				expect(sevNorm).toContain('Sections 2 or 3');
				expect(sevNorm).toContain('copyright or patent license');
				expect(termNorm).toContain(`patent litigation retaliation under Section ${patSec.number}`);
			} else {
				expect(license.sections.some((s) => s.key === 'patents')).toBe(false);
				expect(condNorm).toContain('Section 2');
				expect(condNorm).not.toContain('Sections 2 and 3');
				expect(sevNorm).toContain('Section 2');
				expect(sevNorm).not.toContain('Sections 2 or 3');
			}

			const grantNorm = norm(license.sections[1].body);

			// P1-7: Corresponding Source includes System Libraries exclusion for C & N + post-termination fulfillment carve-out & §2 alignment; absent in P
			if (config.base !== 'P') {
				expect(defNorm).toContain('System Libraries');
				expect(condNorm).toContain('three (3) years');
				expect(grantNorm).toContain('EXCEPT AS EXPRESSLY PROVIDED FOR THE DISCHARGE OF PRE-EXISTING SOURCE DELIVERY OBLIGATIONS');
				expect(termNorm).toContain('Notwithstanding the exclusion of rights under Section 2');
				expect(termNorm).toContain('deposit the relevant unmodified Corresponding Source in an independent archive or mirror operated by a non-Excluded Entity');
				expect(termNorm).toContain('This limited permission does not authorize any other use, modification, exploitation, or further distribution');
				expect(termNorm).toContain('accrued Corresponding Source delivery obligations');
			} else {
				expect(license.fullText).not.toContain('Corresponding Source');
				expect(grantNorm).not.toContain('PRE-EXISTING SOURCE DELIVERY OBLIGATIONS');
			}
			if (config.base === 'N') {
				expect(condNorm).toContain('headless APIs');
			}

			// P0-5: TDM section respects mandatory statutory exceptions
			if (config.tdmBan) {
				const tdmSec = license.sections.find((s) => s.key === 'tdm')!;
				expect(tdmSec).toBeDefined();
				const tdmNorm = norm(tdmSec.body);
				expect(tdmNorm).toContain('Article 4(3)');
				expect(tdmNorm).toContain('Article 3 of Directive (EU) 2019/790');
				expect(tdmNorm).toContain('To the maximum extent permitted by applicable law');
				expect(sevNorm).toContain(`Section ${tdmSec.number}`);
			} else {
				expect(license.sections.some((s) => s.key === 'tdm')).toBe(false);
			}

			// Unified No Laundering & Deemed Transfer across all variants (with public channel safe harbor)
			expect(condNorm).toContain('No Laundering, Transfer, or Deemed Transfer to Excluded Entities:');
			expect(condNorm).toContain('copy or substantial portion of the Work or any Derivative Work');
			expect(condNorm).toContain('(2) make a Deemed Transfer (whether of the whole or any portion of the Work or any Derivative Work)');
			expect(condNorm).toContain('as an independent contractual obligation regardless of whether any transient server-side processing constitutes a reproduction');
			expect(condNorm).toContain('operate the Work or any Derivative Work as a service on behalf of an Excluded Entity');
			expect(condNorm).toContain('mere publication or hosting of the Work or a Derivative Work through a generally accessible, non-targeted public distribution channel');
			expect(condNorm).not.toContain('outputs, or training data');

			// ADPR (Anthropic Direct Product Rule)
			if (config.directProduct) {
				const extSec = license.sections.find((s) => s.key === 'extended')!;
				expect(extSec).toBeDefined();
				expect(extSec.title).toBe('ANTHROPIC DIRECT PRODUCT RULE');
				const extNorm = norm(extSec.body);
				expect(defNorm).toContain('"Production System" means');
				expect(defNorm).toContain('A "Major Component" of a Production System');
				expect(defNorm).toContain('"Controlled Product" means:');
				expect(defNorm).toContain('actually performs an essential production, generation, compilation, transformation, or processing function in producing that immediate product');
				expect(defNorm).toContain('multi-function or multi-backend Production System using solely independent components');
				expect(defNorm).toContain('constitute a Direct Product for the purpose of applying paragraph (ii) again');
				expect(extNorm).toContain(`(including Section ${condSec.number})`);
				expect(extNorm).toContain('(d) Public Availability.');
				expect(extNorm).toContain('does not impose an affirmative obligation to screen, investigate, or verify');
				expect(extNorm).toContain('nothing in this subsection grants any right, license, or authorization to an Excluded Entity');
				expect(extNorm).toContain('(e) Anti-Evasion.');
				expect(extNorm).toContain('(f) Nature of Obligations.');
				expect(extNorm).toContain('subject to a presumption of denial');
				expect(extNorm).toContain('an undertaking for the benefit of humanity');
				expect(extNorm).toContain('(i) Survival of Obligations.');
				expect(extNorm).toContain('produced, generated, compiled, processed, or obtained while exercising rights under this License or in breach of its terms');
				expect(extNorm).toContain('determined at the time of the relevant transaction');
				expect(sevNorm).toContain(`the Anthropic Direct Product Rule in Section ${extSec.number}`);
				expect(termNorm).toContain(`Section ${extSec.number} (Anthropic Direct Product Rule)`);
				expect(termNorm).toContain(`all obligations under Section ${extSec.number} (Anthropic Direct Product Rule, including Anti-Evasion) with respect to any Controlled Product produced, generated, compiled, processed, or obtained while exercising rights under this License or in breach of its terms`);
			} else {
				expect(license.sections.some((s) => s.key === 'extended')).toBe(false);
				expect(defNorm).not.toContain('"Controlled Product"');
			}

			// P0-3 + two-tier subjective threshold + limited cure permission + survival: TERMINATION AND REINSTATEMENT rules
			expect(termSec.title).toBe('TERMINATION AND REINSTATEMENT');
			expect(termNorm).toContain(
				'Upon ceasing to qualify as an Excluded Entity, a person or entity shall automatically become eligible for the grants under this License, subject to all other applicable terms and conditions.'
			);
			expect(termNorm).toContain('Limited Permission to Cure');
			expect(termNorm).toContain('delivery of corrective notices, replacement license materials, or corrected copies to recipients of the prior non-compliant distribution');
			expect(termNorm).toContain('distribution to additional recipients until full cure is completed');
			expect(termNorm).toContain('where a violation cannot be fully reversed, cure under this subsection (c) requires immediate cessation');
			expect(termNorm).toContain('nothing in this sentence makes a violation described in subsection (e) eligible for automatic reinstatement');
			expect(termNorm).toContain('Cure Before Notice');
			expect(termNorm).toContain('whether independently or through a third party');
			expect(termNorm).toContain('Cure Within 45 Days of First Notice');
			expect(termNorm).toContain('Subsequent reminders or notices concerning the same continuing violation shall not restart or extend the cure period');
			expect(termNorm).toContain('Forfeiture After 45 Days');
			expect(termNorm).toContain('prospectively only');
			expect(termNorm).toContain('downstream recipients');
			expect(termNorm).toContain('actual positive knowledge, willful blindness, or intentional evasion');
			expect(termNorm).toContain('other factually disputed or non-willful violations remain eligible for cure');
			expect(termNorm).toContain('(f) Survival:');
			expect(termNorm).toContain(`Sections ${discSec.number} (Disclaimer of Warranty and Limitation of Liability) and ${sevSec.number} (Severability and Construction)`);

			// P2-9: Disclaimer covers contributors & licensors; Severability includes narrowing
			expect(discNorm).toContain('COPYRIGHT HOLDER, AUTHORS, CONTRIBUTORS, OR LICENSORS');
			expect(sevSec.title).toBe('SEVERABILITY AND CONSTRUCTION');
			expect(sevNorm).toContain('narrowed and enforced');

			// Line-wrapping and formatting hygiene across all sections & guide
			expect(license.fullDocumentWithGuide).not.toContain('\r');
			expect(license.fullDocumentWithGuide).not.toContain('\n\n\n');
			for (const sec of license.sections) {
				for (const line of sec.body.split('\n')) {
					expect(line.endsWith(' ')).toBe(false);
					expect(line.length).toBeLessThanOrEqual(76);
				}
			}
			for (const line of license.howToApply.split('\n')) {
				expect(line.endsWith(' ')).toBe(false);
				expect(line.length).toBeLessThanOrEqual(78);
			}
		}
	});

	it('generates the full NaCl Reference section set for NA0-N-S3-PT-DP-CO', () => {
		const nacl = generateLicense(parseLicenseId('NA0-N-S3-PT-DP-CO')!);
		expect(nacl.sections.map((s) => s.key)).toEqual([
			'definitions',
			'grant',
			'patents',
			'conditions',
			'extended',
			'termination',
			'disclaimer',
			'severability'
		]);
		const fullNorm = nacl.fullText.replace(/\s+/g, ' ');
		expect(fullNorm).toContain('Dario Amodei');
		expect(fullNorm).toContain('Remote Network Interaction (Network Copyleft)');
		expect(fullNorm).toContain('forty-five (45) calendar days');
		expect(fullNorm).toContain('ANTHROPIC DIRECT PRODUCT RULE');
		expect(fullNorm).toContain('Anti-Evasion');
		expect(fullNorm).toContain('presumption of denial');
		expect(fullNorm).toContain('an undertaking for the benefit of humanity');
	});
});
