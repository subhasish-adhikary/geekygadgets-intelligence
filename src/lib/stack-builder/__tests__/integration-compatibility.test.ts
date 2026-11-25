import { describe, it, expect } from 'vitest';
import type { PublicIntegration } from '@/types/catalogue';
import {
  checkTriggerModelRequirement,
  evaluateIntegrationCompatibility,
  normalizeDirectionality,
  normalizeTriggerModel,
  type ExtendedIntegrationRequirement,
} from '../integration-compatibility';

describe('Phase 4.3 Integration Compatibility Engine', () => {
  // ===========================================================================
  // 1. Mechanism Support & Plan Dependency Matrix (Reusing Phase 4.2 Engine)
  // ===========================================================================
  describe('1. Supported mechanisms and plan dependencies', () => {
    it('maps verified mechanisms distinctly and enforces conservative plan dependency checks', () => {
      const reqs: ExtendedIntegrationRequirement[] = [
        {
          id: 'r-native',
          capability: 'CRM Sync',
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: {
            target_tool_name: 'Synthetic CRM Alpha',
            acceptable_mechanisms: ['native'],
          },
        },
        {
          id: 'r-api',
          capability: 'Data Warehouse Push',
          priority: 'important',
          source: 'user_defined',
          required_integration: {
            target_tool_name: 'Synthetic Warehouse Beta',
            acceptable_mechanisms: ['native', 'public_api'],
          },
        },
        {
          id: 'r-webhook',
          capability: 'Event Alert',
          priority: 'optional',
          source: 'user_defined',
          required_integration: {
            target_tool_name: 'Synthetic Slack Gamma',
            acceptable_mechanisms: ['webhook'],
          },
        },
        {
          id: 'r-plan-gate',
          capability: 'Enterprise Sync',
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: {
            target_tool_name: 'Synthetic ERP Delta',
            acceptable_mechanisms: ['native'],
          },
        },
      ];

      const pubInts: PublicIntegration[] = [
        {
          product_slug: 'cand',
          target_name: 'Synthetic CRM Alpha',
          integration_type: 'native',
          data_flow_direction: 'Bidirectional',
          trigger_model: 'Real-time',
          verification_status: 'verified',
        },
        {
          product_slug: 'cand',
          target_name: 'Synthetic Warehouse Beta',
          integration_type: 'public_api',
          data_flow_direction: 'Outbound only',
          trigger_model: 'Scheduled batch',
          verification_status: 'verified',
        },
        {
          product_slug: 'cand',
          target_name: 'Synthetic Slack Gamma',
          integration_type: 'webhook',
          verification_status: 'verified',
        },
        {
          product_slug: 'cand',
          target_name: 'Synthetic ERP Delta',
          integration_type: 'native',
          plan_dependency: 'Enterprise Tier',
          verification_status: 'verified',
        },
      ];

      // Candidate on 'Pro' plan -> Enterprise Delta remains plan_dependent -> unknown!
      const reportPro = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Platform',
        source_product_slug: 'cand',
        requirements: reqs,
        published_integrations: pubInts,
        candidate_plan: { product_slug: 'cand', plan_name: 'Pro Plan' },
      });

      const byIdPro = new Map(reportPro.entries.map((e) => [e.requirement_id, e]));
      expect(byIdPro.get('r-native')?.compatibility_item.status).toBe('supported_native');
      expect(byIdPro.get('r-api')?.compatibility_item.status).toBe('supported_api');
      expect(byIdPro.get('r-webhook')?.compatibility_item.status).toBe('supported_webhook');
      expect(byIdPro.get('r-plan-gate')?.compatibility_item.status).toBe('unknown');
      expect(byIdPro.get('r-plan-gate')?.compatibility_outcome).toBe('plan_dependent');
      expect(reportPro.hard_constraint_outcome).toBe('requires_verification');

      // Candidate on 'Enterprise Lite' plan -> conflicting qualifier must remain unknown (not satisfied)
      const reportEntLite = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Platform',
        source_product_slug: 'cand',
        requirements: reqs,
        published_integrations: pubInts,
        candidate_plan: { product_slug: 'cand', plan_name: 'Enterprise Lite' },
      });
      const erpLite = reportEntLite.entries.find((e) => e.requirement_id === 'r-plan-gate');
      expect(erpLite?.compatibility_item.status).toBe('unknown');
      expect(erpLite?.plan_dependency_ambiguity).toBe(true);

      // Candidate on confirmed 'Enterprise' plan -> unlocks Enterprise Delta to supported_native!
      const reportEnt = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Platform',
        source_product_slug: 'cand',
        requirements: reqs,
        published_integrations: pubInts,
        candidate_plan: { product_slug: 'cand', plan_name: 'Enterprise' },
      });
      const erpEnt = reportEnt.entries.find((e) => e.requirement_id === 'r-plan-gate');
      expect(erpEnt?.compatibility_item.status).toBe('supported_native');
      expect(reportEnt.hard_constraint_outcome).toBe('pass');
      expect(reportEnt.verified_exact_count).toBe(2); // r-native + r-plan-gate
      expect(reportEnt.verified_partial_count).toBe(2); // r-api + r-webhook
      expect(reportEnt.compatibility_score).toBe(75); // (2*1 + 2*0.5)/4 * 100
      expect(reportEnt.suitability_dimension.score).toBe(75);
      expect(reportEnt.suitability_dimension.evidence_status).toBe('partial');
    });
  });

  // ===========================================================================
  // 2. Directionality, Trigger Model & Unknown Evidence Handling
  // ===========================================================================
  describe('2. Directionality and trigger model verification', () => {
    it('respects directionality and trigger model constraints and leaves missing evidence as unknown', () => {
      expect(normalizeDirectionality('Two-way')).toBe('bidirectional');
      expect(normalizeTriggerModel('Event-driven')).toBe('event_driven');

      const reqBidirectional: ExtendedIntegrationRequirement = {
        id: 'req-bi',
        capability: 'Two-way Lead Sync',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic CRM Alpha',
          acceptable_mechanisms: ['native', 'public_api'],
        },
        required_directionality: 'bidirectional',
        required_trigger_model: 'real_time',
      };

      // Case A: Native record is one-way outbound -> fails directionality ('incompatible')
      const oneWayReport = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Platform',
        source_product_slug: 'cand',
        requirements: [reqBidirectional],
        published_integrations: [
          {
            product_slug: 'cand',
            target_name: 'Synthetic CRM Alpha',
            integration_type: 'native',
            data_flow_direction: 'Outbound only',
            trigger_model: 'Real-time',
            verification_status: 'verified',
          },
        ],
      });
      expect(oneWayReport.entries[0]?.compatibility_outcome).toBe('directionality_incompatible');
      expect(oneWayReport.entries[0]?.compatibility_item.status).toBe('incompatible');
      expect(oneWayReport.hard_constraint_outcome).toBe('fail');

      // Case B: Missing directionality -> MUST remain unknown (never treated as compatible)
      const missingDirReport = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Platform',
        source_product_slug: 'cand',
        requirements: [reqBidirectional],
        published_integrations: [
          {
            product_slug: 'cand',
            target_name: 'Synthetic CRM Alpha',
            integration_type: 'native',
            data_flow_direction: undefined,
            trigger_model: 'Real-time',
            verification_status: 'verified',
          },
        ],
      });
      expect(missingDirReport.entries[0]?.compatibility_outcome).toBe('directionality_unknown');
      expect(missingDirReport.entries[0]?.compatibility_item.status).toBe('unknown');
      expect(missingDirReport.hard_constraint_outcome).toBe('requires_verification');

      // Case C: Scheduled polling cannot satisfy real-time trigger constraint
      const scheduledTriggerReport = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Platform',
        source_product_slug: 'cand',
        requirements: [reqBidirectional],
        published_integrations: [
          {
            product_slug: 'cand',
            target_name: 'Synthetic CRM Alpha',
            integration_type: 'native',
            data_flow_direction: 'Bidirectional',
            trigger_model: 'Scheduled batch',
            verification_status: 'verified',
          },
        ],
      });
      expect(scheduledTriggerReport.entries[0]?.compatibility_outcome).toBe('trigger_model_incompatible');
      expect(scheduledTriggerReport.entries[0]?.compatibility_item.status).toBe('incompatible');
      expect(scheduledTriggerReport.hard_constraint_outcome).toBe('fail');

      // Case D: Native is inbound-only, but public_api explicitly satisfies bidirectional + real_time -> selects supported_api
      const multiOptionReport = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Platform',
        source_product_slug: 'cand',
        requirements: [reqBidirectional],
        published_integrations: [
          {
            product_slug: 'cand',
            target_name: 'Synthetic CRM Alpha',
            integration_type: 'native',
            data_flow_direction: 'Inbound only',
            trigger_model: 'Real-time',
            verification_status: 'verified',
          },
          {
            product_slug: 'cand',
            target_name: 'Synthetic CRM Alpha',
            integration_type: 'public_api',
            data_flow_direction: 'Bidirectional',
            trigger_model: 'Event-driven',
            verification_status: 'verified',
          },
        ],
      });
      expect(multiOptionReport.entries[0]?.compatibility_item.status).toBe('supported_api');
      expect(multiOptionReport.hard_constraint_outcome).toBe('pass');
    });
  });

  // ===========================================================================
  // 3. Contradictory Evidence & User-Reported Isolation
  // ===========================================================================
  describe('3. Contradictory catalogue evidence and user-reported segregation', () => {
    it('detects contradictory directionality/status in identical mechanism/tier records and downgrades to unknown', () => {
      const req: ExtendedIntegrationRequirement = {
        id: 'req-crm',
        capability: 'CRM Sync',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic CRM Alpha',
          acceptable_mechanisms: ['native'],
        },
      };

      const contradictingRecords: PublicIntegration[] = [
        {
          product_slug: 'cand',
          target_name: 'Synthetic CRM Alpha',
          integration_type: 'native',
          data_flow_direction: 'Inbound only',
          trigger_model: 'Real-time',
          verification_status: 'verified',
        },
        {
          product_slug: 'cand',
          target_name: 'Synthetic CRM Alpha',
          integration_type: 'native',
          data_flow_direction: 'Outbound only',
          trigger_model: 'Real-time',
          verification_status: 'verified',
        },
      ];

      const report = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Platform',
        source_product_slug: 'cand',
        requirements: [req],
        published_integrations: contradictingRecords,
      });

      expect(report.has_contradictions).toBe(true);
      expect(report.contradictions[0]?.contradiction_type).toBe('conflicting_directionality');
      expect(report.entries[0]?.compatibility_outcome).toBe('contradictory_evidence');
      expect(report.entries[0]?.compatibility_item.status).toBe('unknown');
      expect(report.verified_signals).toBe(0);
      expect(report.hard_constraint_outcome).toBe('requires_verification');
      expect(report.suitability_dimension.evidence_status).toBe('insufficient');
    });

    it('keeps user-reported integrations strictly unverified and detects conflicts with verified catalogue rejections', () => {
      const req: ExtendedIntegrationRequirement = {
        id: 'req-dialer',
        capability: 'Dialer Sync',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic Telephony',
          acceptable_mechanisms: ['native'],
        },
      };

      const report = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Sales Suite',
        source_product_slug: 'synth-sales',
        requirements: [req],
        published_integrations: [
          {
            product_slug: 'synth-sales',
            target_name: 'Synthetic Telephony',
            integration_type: 'custom', // Incompatible with native!
            verification_status: 'verified',
          },
        ],
        // User claims Synthetic Telephony works!
        user_reported_integrations: ['Synthetic Telephony', 'Synthetic Legacy Mailer'],
      });

      // Verified catalogue rejects 'custom' as incompatible
      expect(report.entries[0]?.compatibility_item.status).toBe('incompatible');

      // User claims remain segregated and unverified ('unknown')
      expect(report.user_reported_claims.length).toBe(2);
      for (const claim of report.user_reported_claims) {
        expect(claim.provenance).toBe('user_reported');
        expect(claim.verified).toBe(false);
        expect(claim.compatibility_item.status).toBe('unknown');
      }

      const telephonyClaim = report.user_reported_claims.find(
        (c) => c.claimed_target === 'Synthetic Telephony'
      );
      expect(telephonyClaim?.contradicts_catalogue).toBe(true);
      expect(report.contradictions.some((c) => c.contradiction_type === 'user_claim_conflicts_with_catalogue')).toBe(true);
    });
  });

  // ===========================================================================
  // 4. Order-Independence / Determinism
  // ===========================================================================
  describe('4. Deterministic order-independence', () => {
    it('produces byte-for-byte identical compatibility reports across reordered requirements and records', () => {
      const req1: ExtendedIntegrationRequirement = {
        id: 'r1',
        capability: 'Cap 1',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Tool A', acceptable_mechanisms: ['native', 'public_api'] },
      };
      const req2: ExtendedIntegrationRequirement = {
        id: 'r2',
        capability: 'Cap 2',
        priority: 'important',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Tool B', acceptable_mechanisms: ['webhook'] },
      };

      const int1: PublicIntegration = { product_slug: 'cand', target_name: 'Tool A', integration_type: 'public_api', verification_status: 'verified' };
      const int2: PublicIntegration = { product_slug: 'cand', target_name: 'Tool A', integration_type: 'native', verification_status: 'verified' };
      const int3: PublicIntegration = { product_slug: 'cand', target_name: 'Tool B', integration_type: 'webhook', verification_status: 'verified' };

      const r1 = evaluateIntegrationCompatibility({
        source_tool_name: 'Cand',
        source_product_slug: 'cand',
        requirements: [req1, req2],
        published_integrations: [int1, int2, int3],
        user_reported_integrations: ['Claim Z', 'Claim A'],
      });
      const r2 = evaluateIntegrationCompatibility({
        source_tool_name: 'Cand',
        source_product_slug: 'cand',
        requirements: [req2, req1],
        published_integrations: [int3, int1, int2],
        user_reported_integrations: ['Claim A', 'Claim Z'],
      });

      expect(JSON.stringify(r1)).toBe(JSON.stringify(r2));
    });
  });

  // ===========================================================================
  // 5. Phase 4.3 Review Correction: Trigger Model Compatibility Matrix
  // ===========================================================================
  describe('5. Trigger model compatibility matrix & hard-constraint consistency', () => {
    it('enforces exact trigger model compatibility matrix without unsafe pass-through', () => {
      const matrix: Array<{
        required: 'real_time' | 'event_driven' | 'scheduled' | 'manual' | 'unknown' | null;
        documented: 'real_time' | 'event_driven' | 'scheduled' | 'manual' | 'unknown';
        expected: 'pass' | 'incompatible' | 'unknown' | 'not_applicable';
      }> = [
        // real_time requirement: accepts real_time and event_driven only
        { required: 'real_time', documented: 'real_time', expected: 'pass' },
        { required: 'real_time', documented: 'event_driven', expected: 'pass' },
        { required: 'real_time', documented: 'scheduled', expected: 'incompatible' },
        { required: 'real_time', documented: 'manual', expected: 'incompatible' },
        { required: 'real_time', documented: 'unknown', expected: 'unknown' },

        // event_driven requirement: accepts event_driven and real_time only
        { required: 'event_driven', documented: 'real_time', expected: 'pass' },
        { required: 'event_driven', documented: 'event_driven', expected: 'pass' },
        { required: 'event_driven', documented: 'scheduled', expected: 'incompatible' },
        { required: 'event_driven', documented: 'manual', expected: 'incompatible' },
        { required: 'event_driven', documented: 'unknown', expected: 'unknown' },

        // scheduled requirement: strictly scheduled; real_time/event_driven/manual must fail
        { required: 'scheduled', documented: 'real_time', expected: 'incompatible' },
        { required: 'scheduled', documented: 'event_driven', expected: 'incompatible' },
        { required: 'scheduled', documented: 'scheduled', expected: 'pass' },
        { required: 'scheduled', documented: 'manual', expected: 'incompatible' },
        { required: 'scheduled', documented: 'unknown', expected: 'unknown' },

        // manual requirement: strictly manual; automated models must fail
        { required: 'manual', documented: 'real_time', expected: 'incompatible' },
        { required: 'manual', documented: 'event_driven', expected: 'incompatible' },
        { required: 'manual', documented: 'scheduled', expected: 'incompatible' },
        { required: 'manual', documented: 'manual', expected: 'pass' },
        { required: 'manual', documented: 'unknown', expected: 'unknown' },

        // null or unknown requirement: not applicable
        { required: null, documented: 'real_time', expected: 'not_applicable' },
        { required: null, documented: 'event_driven', expected: 'not_applicable' },
        { required: null, documented: 'scheduled', expected: 'not_applicable' },
        { required: null, documented: 'manual', expected: 'not_applicable' },
        { required: null, documented: 'unknown', expected: 'not_applicable' },
        { required: 'unknown', documented: 'real_time', expected: 'not_applicable' },
        { required: 'unknown', documented: 'event_driven', expected: 'not_applicable' },
        { required: 'unknown', documented: 'scheduled', expected: 'not_applicable' },
        { required: 'unknown', documented: 'manual', expected: 'not_applicable' },
        { required: 'unknown', documented: 'unknown', expected: 'not_applicable' },
      ];

      for (const row of matrix) {
        expect(checkTriggerModelRequirement(row.required, row.documented)).toBe(row.expected);
      }
    });

    it('keeps evaluateIntegrationCompatibility status and hard_constraint_outcome consistent for scheduled and manual triggers', () => {
      const buildReq = (
        trigger: 'scheduled' | 'manual' | 'real_time' | 'event_driven'
      ): ExtendedIntegrationRequirement => ({
        id: `req-${trigger}`,
        capability: 'Sync',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic Target X',
          acceptable_mechanisms: ['native'],
        },
        required_trigger_model: trigger,
      });

      const buildInt = (triggerModel?: string): PublicIntegration[] => [
        {
          product_slug: 'cand',
          target_name: 'Synthetic Target X',
          integration_type: 'native',
          trigger_model: triggerModel,
          verification_status: 'verified',
        },
      ];

      // Scheduled requirement with Real-time evidence -> incompatible + hard_constraint fail
      const schedVsRt = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Source',
        source_product_slug: 'cand',
        requirements: [buildReq('scheduled')],
        published_integrations: buildInt('Real-time'),
      });
      expect(schedVsRt.entries[0]?.compatibility_outcome).toBe('trigger_model_incompatible');
      expect(schedVsRt.entries[0]?.compatibility_item.status).toBe('incompatible');
      expect(schedVsRt.hard_constraint_outcome).toBe('fail');

      // Manual requirement with Event-driven evidence -> incompatible + hard_constraint fail
      const manualVsEv = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Source',
        source_product_slug: 'cand',
        requirements: [buildReq('manual')],
        published_integrations: buildInt('Event-driven'),
      });
      expect(manualVsEv.entries[0]?.compatibility_outcome).toBe('trigger_model_incompatible');
      expect(manualVsEv.entries[0]?.compatibility_item.status).toBe('incompatible');
      expect(manualVsEv.hard_constraint_outcome).toBe('fail');

      // Scheduled requirement with missing/unknown trigger model -> unknown + requires_verification
      const schedVsUnknown = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Source',
        source_product_slug: 'cand',
        requirements: [buildReq('scheduled')],
        published_integrations: buildInt(undefined),
      });
      expect(schedVsUnknown.entries[0]?.compatibility_outcome).toBe('trigger_model_unknown');
      expect(schedVsUnknown.entries[0]?.compatibility_item.status).toBe('unknown');
      expect(schedVsUnknown.hard_constraint_outcome).toBe('requires_verification');

      // Scheduled requirement with Scheduled batch evidence -> pass
      const schedVsSched = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Source',
        source_product_slug: 'cand',
        requirements: [buildReq('scheduled')],
        published_integrations: buildInt('Scheduled batch'),
      });
      expect(schedVsSched.entries[0]?.compatibility_item.status).toBe('supported_native');
      expect(schedVsSched.hard_constraint_outcome).toBe('pass');

      // Manual requirement with Manual trigger evidence -> pass
      const manualVsManual = evaluateIntegrationCompatibility({
        source_tool_name: 'Synthetic Source',
        source_product_slug: 'cand',
        requirements: [buildReq('manual')],
        published_integrations: buildInt('Manual CSV export'),
      });
      expect(manualVsManual.entries[0]?.compatibility_item.status).toBe('supported_native');
      expect(manualVsManual.hard_constraint_outcome).toBe('pass');
    });
  });
});
