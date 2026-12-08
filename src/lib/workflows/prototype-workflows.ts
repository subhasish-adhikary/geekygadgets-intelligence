import { z } from 'zod';
import { getPrototypeDemoProductBySlug } from '@/lib/prototype/demo-catalogue';
import type { GtmCategory, PublicProduct } from '@/types/catalogue';

/**
 * Separated Synthetic Workflow Intelligence Data Layer
 *
 * Governance boundary:
 * - Contains ONLY clearly labelled synthetic prototype workflow architecture data.
 * - Zero connection to `src/config/catalogue_governance.json`, `src/data/catalogue/*.json`,
 *   or restricted `data/research/**` datasets.
 * - Does not assert verified real-vendor integrations, live pricing, or empirical benchmarks.
 * - All example payloads use non-personal synthetic tokens (zero PII).
 * - Omits all Gate 6 restricted object keys and sentinel patterns.
 */

export const CANONICAL_CATEGORY_ENUM = z.enum([
  'CRM and Revenue Operations',
  'Prospecting and Enrichment',
  'Sales Engagement and Outbound',
  'Marketing Automation and ABM',
  'Workflow Automation',
  'Analytics and Attribution',
]);

export const WorkflowStageSchema = z.object({
  stageNumber: z.number().int().min(1).max(6),
  id: z.string().min(1),
  title: z.string().min(1),
  shortLabel: z.string().min(1),
  actorSystem: z.string().min(1),
  categoryRole: CANONICAL_CATEGORY_ENUM,
  actionSummary: z.string().min(1),
  outputSignal: z.string().min(1),
});

export const WorkflowDataHandoffSchema = z.object({
  id: z.string().min(1),
  fromStageNumber: z.number().int().min(1).max(5),
  toStageNumber: z.number().int().min(2).max(6),
  transportMechanism: z.string().min(1),
  payloadPurpose: z.string().min(1),
  syntheticExampleFields: z.array(
    z.object({
      fieldName: z.string().min(1),
      syntheticValue: z.string().min(1),
      fieldRule: z.string().min(1),
    })
  ).min(1),
});

export const WorkflowImplementationStepSchema = z.object({
  stepNumber: z.number().int().min(1),
  title: z.string().min(1),
  guidance: z.string().min(1),
  verificationHint: z.string().min(1),
});

export const WorkflowFailureModeSchema = z.object({
  id: z.string().min(1),
  failureScenario: z.string().min(1),
  affectedStage: z.string().min(1),
  detectionSignal: z.string().min(1),
  recoveryMitigation: z.string().min(1),
});

export const WorkflowChecklistItemSchema = z.object({
  id: z.string().min(1),
  checkTitle: z.string().min(1),
  expectedBehavior: z.string().min(1),
});

export const WorkflowSecurityControlSchema = z.object({
  id: z.string().min(1),
  controlArea: z.string().min(1),
  requirement: z.string().min(1),
});

export const WorkflowRelatedDemoRoleSchema = z.object({
  demoProductSlug: z.string().min(1),
  workflowRole: z.string().min(1),
  illustrativeUsage: z.string().min(1),
});

export const WorkflowBlueprintSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  eyebrow: z.string().min(1),
  prototypeBadgeLabel: z.string().min(1),
  isSyntheticPrototype: z.literal(true),
  lastReviewedDate: z.string().min(1),
  summary: z.string().min(1),
  businessObjective: z.string().min(1),
  expectedOutcome: z.string().min(1),
  intendedUser: z.string().min(1),
  indicativeComplexity: z.enum(['Low', 'Low-Medium', 'Medium', 'High']),
  complexityRationale: z.string().min(1),
  categories: z.array(CANONICAL_CATEGORY_ENUM).min(1),
  architectureDisclaimer: z.string().min(1),
  triggerSummary: z.string().min(1),
  preconditions: z.array(z.string().min(1)).min(1),
  assumptions: z.array(z.string().min(1)).min(1),
  stages: z.array(WorkflowStageSchema).length(6),
  dataHandoffs: z.array(WorkflowDataHandoffSchema).min(5),
  implementationGuidance: z.array(WorkflowImplementationStepSchema).min(4),
  failureModes: z.array(WorkflowFailureModeSchema).min(4),
  acceptanceChecklist: z.array(WorkflowChecklistItemSchema).min(4),
  securityAndPrivacyControls: z.array(WorkflowSecurityControlSchema).min(4),
  relatedDemoProducts: z.array(WorkflowRelatedDemoRoleSchema).min(1),
});

export const PlannedWorkflowSlotSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  targetPhase: z.string().min(1),
  plannedScopeSummary: z.string().min(1),
  availabilityLabel: z.literal('Planned — Not Yet Available'),
});

export type WorkflowStage = z.infer<typeof WorkflowStageSchema>;
export type WorkflowDataHandoff = z.infer<typeof WorkflowDataHandoffSchema>;
export type WorkflowImplementationStep = z.infer<typeof WorkflowImplementationStepSchema>;
export type WorkflowFailureMode = z.infer<typeof WorkflowFailureModeSchema>;
export type WorkflowChecklistItem = z.infer<typeof WorkflowChecklistItemSchema>;
export type WorkflowSecurityControl = z.infer<typeof WorkflowSecurityControlSchema>;
export type WorkflowRelatedDemoRole = z.infer<typeof WorkflowRelatedDemoRoleSchema>;
export type WorkflowBlueprint = z.infer<typeof WorkflowBlueprintSchema>;
export type PlannedWorkflowSlot = z.infer<typeof PlannedWorkflowSlotSchema>;

export interface ResolvedWorkflowDemoProfile {
  product: PublicProduct;
  workflowRole: string;
  illustrativeUsage: string;
}

const RAW_SYNTHETIC_WORKFLOWS: readonly WorkflowBlueprint[] = [
  {
    slug: 'lead-capture-to-crm-to-sales-followup',
    title: 'Lead capture to CRM to sales follow-up',
    eyebrow: 'Synthetic Workflow Blueprint 01',
    prototypeBadgeLabel: 'Synthetic Prototype Blueprint',
    isSyntheticPrototype: true,
    lastReviewedDate: '2026-12-09',
    summary:
      'Reference GTM blueprint showing how an inbound website enquiry moves safely through validation, enrichment, CRM upsert, deterministic routing, sales SLA task creation, and funnel reporting.',
    businessObjective:
      'Eliminate manual copy-paste delays and dropped website enquiries so Indian B2B SaaS revenue teams convert inbound intent into assigned, tracked sales conversations consistently.',
    expectedOutcome:
      'Every qualified inbound enquiry results in a single deduplicated CRM record, a deterministic owner assignment, an immediate rep action task, and an auditable funnel milestone.',
    intendedUser:
      'RevOps, Growth Operations, and Sales Ops leads at B2B SaaS teams (10–200 employees) managing inbound demo and pricing enquiries.',
    indicativeComplexity: 'Low-Medium',
    complexityRationale:
      'Indicative baseline assumes standard webhook capture, one firmographic lookup step, and built-in CRM routing rules; custom multi-region scoring increases effort.',
    categories: [
      'Marketing Automation and ABM',
      'Workflow Automation',
      'Prospecting and Enrichment',
      'CRM and Revenue Operations',
      'Sales Engagement and Outbound',
      'Analytics and Attribution',
    ] satisfies GtmCategory[],
    architectureDisclaimer:
      'Illustrative prototype architecture only. Component labels and linked synthetic demo profiles demonstrate structural roles and data boundaries; no live vendor connector, SLA benchmark, or pricing tier is verified here.',
    triggerSummary:
      'Signed JSON webhook fired upon validated website enquiry submission with an idempotent client submission key.',
    preconditions: [
      'Agreed deduplication key hierarchy (for example: hashed work-domain identifier + external submission token) before syncing records.',
      'Dedicated non-production sandbox environment with synthetic test tokens for verifying field mappings.',
      'Documented territory, deal-segment, or round-robin ownership fallback queue so no lead ever stalls unassigned.',
      'API credentials scoped strictly to lead/task write endpoints with secret rotation and webhook HMAC verification enabled.',
    ],
    assumptions: [
      'Enrichment API latency can occasionally exceed synchronous UX thresholds, so enrichment runs asynchronously after enquiry receipt.',
      'Not every submission maps cleanly to firmographic records; workflows must proceed safely when enrichment returns partial or unknown fields.',
      'Sales follow-up alerts reference CRM record URLs or opaque IDs rather than copying raw personal contact payloads into chat channels.',
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'stage-capture',
        title: 'Prospect submits website enquiry',
        shortLabel: '1. Capture',
        actorSystem: 'Inbound Capture Surface (Synthetic)',
        categoryRole: 'Marketing Automation and ABM',
        actionSummary:
          'Receives buyer enquiry intent, validates required business fields, applies bot/spam checks, and emits a signed submission event.',
        outputSignal: 'enquiry.submitted (idempotent event token)',
      },
      {
        stageNumber: 2,
        id: 'stage-validate-enrich',
        title: 'Enquiry validated and enriched',
        shortLabel: '2. Enrich',
        actorSystem: 'Orchestration & Enrichment Relay (Synthetic)',
        categoryRole: 'Prospecting and Enrichment',
        actionSummary:
          'Checks corporate domain syntax, rejects disposable submissions, enriches company size/region signals asynchronously, and builds a normalized payload.',
        outputSignal: 'enquiry.normalized (region + segment hints)',
      },
      {
        stageNumber: 3,
        id: 'stage-crm-upsert',
        title: 'CRM lead and contact record created or updated',
        shortLabel: '3. CRM Upsert',
        actorSystem: 'Demo CRM System of Record (Synthetic)',
        categoryRole: 'CRM and Revenue Operations',
        actionSummary:
          'Executes an idempotent lookup by deduplication token and upserts the account/lead record without overwriting verified historical attribution fields.',
        outputSignal: 'crm.record.upserted (record state + dedupe match)',
      },
      {
        stageNumber: 4,
        id: 'stage-routing',
        title: 'Ownership and routing rules assign the lead',
        shortLabel: '4. Route',
        actorSystem: 'Deterministic Routing Engine (Synthetic)',
        categoryRole: 'Workflow Automation',
        actionSummary:
          'Evaluates region (for example India vs. US/EMEA), employee band, and existing account ownership to assign an active rep or fallback triage queue.',
        outputSignal: 'crm.owner.assigned (owner role + SLA tier)',
      },
      {
        stageNumber: 5,
        id: 'stage-followup',
        title: 'Sales follow-up task or notification created',
        shortLabel: '5. Follow-up',
        actorSystem: 'Sales Task & Alert Dispatcher (Synthetic)',
        categoryRole: 'Sales Engagement and Outbound',
        actionSummary:
          'Creates a time-bound CRM follow-up task and notifies the assigned rep queue using opaque record IDs instead of echoing sensitive contact details.',
        outputSignal: 'sales.task.scheduled (SLA due timestamp)',
      },
      {
        stageNumber: 6,
        id: 'stage-reporting',
        title: 'Activity recorded for reporting',
        shortLabel: '6. Report',
        actorSystem: 'Funnel Attribution Store (Synthetic)',
        categoryRole: 'Analytics and Attribution',
        actionSummary:
          'Appends immutable stage timestamps (submitted, routed, first-task-created) for speed-to-lead and funnel conversion reporting.',
        outputSignal: 'analytics.handoff.logged (audit trail)',
      },
    ],
    dataHandoffs: [
      {
        id: 'handoff-1-2',
        fromStageNumber: 1,
        toStageNumber: 2,
        transportMechanism: 'Signed HTTPS Webhook (HMAC-SHA256)',
        payloadPurpose: 'Pass raw submission token and campaign context without downstream storage of unnecessary form text.',
        syntheticExampleFields: [
          {
            fieldName: 'submission_token',
            syntheticValue: 'sub_demo_0194a',
            fieldRule: 'Opaque UUID for retry deduplication',
          },
          {
            fieldName: 'account_domain_hint',
            syntheticValue: 'example-b2b-saas.invalid',
            fieldRule: 'Corporate domain string only; free-webmail domains flagged',
          },
          {
            fieldName: 'intent_category',
            syntheticValue: 'demo_request',
            fieldRule: 'Controlled enum matching capture CTA',
          },
          {
            fieldName: 'utm_campaign_tag',
            syntheticValue: 'q4_india_revops_guide',
            fieldRule: 'Sanitized campaign tag (max 64 chars)',
          },
        ],
      },
      {
        id: 'handoff-2-3',
        fromStageNumber: 2,
        toStageNumber: 3,
        transportMechanism: 'Server-side Workflow Action (Retry + DLQ)',
        payloadPurpose: 'Deliver normalized company segment and bounded enrichment attributes for safe CRM upsert.',
        syntheticExampleFields: [
          {
            fieldName: 'dedupe_key_hash',
            syntheticValue: 'sha256_demo_7f91c2',
            fieldRule: 'One-way keyed hash used solely for duplicate lookup',
          },
          {
            fieldName: 'company_size_band',
            syntheticValue: '51_200',
            fieldRule: 'Bounded bucket; defaults to unknown on enrichment miss',
          },
          {
            fieldName: 'billing_region_hint',
            syntheticValue: 'IN',
            fieldRule: 'ISO country code derived from normalized domain/geo rule',
          },
          {
            fieldName: 'enrichment_state',
            syntheticValue: 'partial_match',
            fieldRule: 'Explicit completeness flag preventing downstream assumptions',
          },
        ],
      },
      {
        id: 'handoff-3-4',
        fromStageNumber: 3,
        toStageNumber: 4,
        transportMechanism: 'CRM Change Event / Internal Trigger',
        payloadPurpose: 'Supply persisted record state so routing rules respect existing account ownership.',
        syntheticExampleFields: [
          {
            fieldName: 'crm_record_token',
            syntheticValue: 'crm_rec_demo_4482',
            fieldRule: 'Synthetic CRM object reference',
          },
          {
            fieldName: 'record_operation',
            syntheticValue: 'created',
            fieldRule: 'created vs updated_existing determines round-robin eligibility',
          },
          {
            fieldName: 'existing_owner_present',
            syntheticValue: 'false',
            fieldRule: 'Prevents reassigning active customer accounts',
          },
        ],
      },
      {
        id: 'handoff-4-5',
        fromStageNumber: 4,
        toStageNumber: 5,
        transportMechanism: 'CRM Task API + Internal Alert Webhook',
        payloadPurpose: 'Trigger SLA-tracked rep action and non-PII notification ping.',
        syntheticExampleFields: [
          {
            fieldName: 'assigned_queue_role',
            syntheticValue: 'india_midmarket_ae_pod',
            fieldRule: 'Role or rep group identifier',
          },
          {
            fieldName: 'sla_window_minutes',
            syntheticValue: '15',
            fieldRule: 'Target response threshold for priority inbound demo intent',
          },
          {
            fieldName: 'crm_deeplink_path',
            syntheticValue: '/workspace/leads/crm_rec_demo_4482',
            fieldRule: 'Relative authenticated path instead of raw lead payload',
          },
        ],
      },
      {
        id: 'handoff-5-6',
        fromStageNumber: 5,
        toStageNumber: 6,
        transportMechanism: 'Structured Event Stream / Scheduled Batch',
        payloadPurpose: 'Record immutable stage timestamps for funnel velocity analysis.',
        syntheticExampleFields: [
          {
            fieldName: 'handoff_event_token',
            syntheticValue: 'evt_handoff_demo_882',
            fieldRule: 'Unique telemetry record key',
          },
          {
            fieldName: 'routing_latency_ms',
            syntheticValue: '4200',
            fieldRule: 'Synthetic elapsed milliseconds from capture to task creation',
          },
          {
            fieldName: 'attribution_channel',
            syntheticValue: 'organic_search',
            fieldRule: 'First-touch channel preserved from Stage 1',
          },
        ],
      },
    ],
    implementationGuidance: [
      {
        stepNumber: 1,
        title: 'Standardize the intake contract and spam defenses',
        guidance:
          'Define a strict JSON intake schema with explicit character limits, bot verification, and a deterministic `submission_token` generated before firing the webhook.',
        verificationHint:
          'Submit a synthetic payload and verify oversized strings or missing required intent flags are rejected cleanly before Stage 2 runs.',
      },
      {
        stepNumber: 2,
        title: 'Decouple enrichment behind bounded timeouts',
        guidance:
          'Execute domain normalization and firmographic lookup inside an isolated relay step with a hard timeout and explicit `enrichment_state` fallback (`complete`, `partial_match`, or `unavailable`).',
        verificationHint:
          'Simulate an HTTP 429 or 5-second timeout from enrichment and confirm the workflow still routes cleanly into CRM with `unavailable` flagged.',
      },
      {
        stepNumber: 3,
        title: 'Implement idempotent CRM upsert before assignment',
        guidance:
          'Match against existing CRM accounts/contacts using your keyed deduplication rule first, creating a new lead only when no match exists and never clobbering original first-touch UTM tags.',
        verificationHint:
          'Replay the exact same webhook payload twice and confirm zero duplicate CRM records or duplicate notifications are generated.',
      },
      {
        stepNumber: 4,
        title: 'Encode deterministic routing with a guaranteed fallback',
        guidance:
          'Order routing rules explicitly: (1) preserve existing active account owner, (2) segment + India/global region match, (3) round-robin among active reps, (4) unassigned RevOps triage queue.',
        verificationHint:
          'Test a synthetic unknown country code and confirm the record routes cleanly to the fallback triage queue.',
      },
      {
        stepNumber: 5,
        title: 'Attach SLA tasks and redacted alerts',
        guidance:
          'Create a prioritized CRM task due within your team SLA window and send rep alerts containing only the opaque record reference, intent tag, and CRM deep-link.',
        verificationHint:
          'Inspect notification payloads to confirm personal email addresses or phone strings are excluded from chat logs.',
      },
      {
        stepNumber: 6,
        title: 'Emit non-PII milestone metrics for reporting',
        guidance:
          'Log stage timestamps and `routing_latency_ms` into your analytics pipeline so RevOps can spot slow enrichment steps or stalled queue handoffs without exporting PII.',
        verificationHint:
          'Verify sandbox test events appear in reporting with timestamps and zero personal identifiers.',
      },
    ],
    failureModes: [
      {
        id: 'fm-webhook-timeout',
        failureScenario: 'Duplicate submissions or lost events during transient webhook timeouts',
        affectedStage: 'Stage 1 -> Stage 2',
        detectionSignal: 'HTTP 5xx/timeout spikes on capture endpoint or duplicate CRM contact alerts.',
        recoveryMitigation:
          'Enforce `submission_token` idempotency with a 24-hour deduplication cache and move failed deliveries to a dead-letter queue with exponential backoff.',
      },
      {
        id: 'fm-enrichment-outage',
        failureScenario: 'Enrichment provider quota exhausted or returning empty firmographics',
        affectedStage: 'Stage 2 -> Stage 3',
        detectionSignal: 'High rate of `enrichment_state = unavailable` or HTTP 429 alerts from relay.',
        recoveryMitigation:
          'Never block CRM creation on enrichment failure; assign `company_size_band = unknown` and route via fallback triage rules with scheduled backfill later.',
      },
      {
        id: 'fm-unmapped-owner',
        failureScenario: 'Inactive rep ID or missing territory leaves lead unassigned (`owner = null`)',
        affectedStage: 'Stage 4 -> Stage 5',
        detectionSignal: 'Zero-owner CRM audit monitor triggers within 2 minutes of record upsert.',
        recoveryMitigation:
          'Maintain a mandatory catch-all RevOps triage queue and alert channel whenever any inbound record misses primary routing rules.',
      },
      {
        id: 'fm-alert-flood',
        failureScenario: 'Backfill CSV import triggers Stage 5 follow-up notifications in bulk',
        affectedStage: 'Stage 3 -> Stage 5',
        detectionSignal: 'Unexpected burst of simultaneous follow-up tasks from batch import source.',
        recoveryMitigation:
          'Gate routing and SLA notifications strictly on `record_source = live_inbound_webhook` and suppress automated rep pings during administrative imports.',
      },
      {
        id: 'fm-schema-drift',
        failureScenario: 'Upstream form enum changes silently break downstream routing predicates',
        affectedStage: 'Stage 1 -> Stage 4',
        detectionSignal: 'Validation parser rejects rising share of inbound webhooks or fallback queue volume spikes.',
        recoveryMitigation:
          'Validate payload schema versions explicitly at Stage 2 ingress and route unrecognized enum values to triage with a schema-warning tag.',
      },
    ],
    acceptanceChecklist: [
      {
        id: 'chk-happy-path',
        checkTitle: 'End-to-end sandbox happy path',
        expectedBehavior:
          'A synthetic `demo_request` submission produces one CRM lead, one assigned owner, one SLA task, and one reporting event inside target latency.',
      },
      {
        id: 'chk-idempotency',
        checkTitle: 'Retry and duplicate-submission guard',
        expectedBehavior:
          'Sending the same `submission_token` three times results in a single CRM record update and zero duplicate sales alerts.',
      },
      {
        id: 'chk-enrichment-failover',
        checkTitle: 'Enrichment failure tolerance',
        expectedBehavior:
          'With enrichment disabled or timed out, Stage 3 still creates the CRM record marked `partial_match` or `unavailable` and routes to fallback.',
      },
      {
        id: 'chk-existing-owner',
        checkTitle: 'Existing account ownership preservation',
        expectedBehavior:
          'Submitting an enquiry for a pre-seeded synthetic account preserves the existing owner instead of round-robin reassigning it.',
      },
      {
        id: 'chk-privacy-audit',
        checkTitle: 'Zero-PII log and chat-notification verification',
        expectedBehavior:
          'Workflow execution logs, analytics events, and chat alert payloads contain opaque tokens only and exclude personal names, emails, and phones.',
      },
    ],
    securityAndPrivacyControls: [
      {
        id: 'sec-webhook-hmac',
        controlArea: 'Webhook authenticity & replay protection',
        requirement:
          'Verify HMAC-SHA256 signatures plus a bounded timestamp tolerance window on every inbound webhook before parsing payloads.',
      },
      {
        id: 'sec-zero-pii-logs',
        controlArea: 'Zero-PII telemetry & chat alert redaction',
        requirement:
          'Strip personal names, work emails, and phone strings from analytics queues, debug logs, and Slack/Teams notifications; link via authenticated CRM IDs only.',
      },
      {
        id: 'sec-least-privilege',
        controlArea: 'Least-privilege API credentials',
        requirement:
          'Scope CRM and relay tokens strictly to lead/task upsert endpoints rather than workspace-wide admin keys, with scheduled rotation.',
      },
      {
        id: 'sec-prototype-boundary',
        controlArea: 'Prototype capture & privacy notice',
        requirement:
          'This page is an educational prototype blueprint: it collects zero form submissions, drops zero tracking cookies, and displays synthetic placeholder fields only.',
      },
    ],
    relatedDemoProducts: [
      {
        demoProductSlug: 'demo-route-bridge',
        workflowRole: 'Stage 2 & Stage 4 Orchestration Relay',
        illustrativeUsage:
          'Illustrates webhook validation, enrichment retries, and deterministic routing logic.',
      },
      {
        demoProductSlug: 'demo-signal-enrich',
        workflowRole: 'Stage 2 Firmographic Context',
        illustrativeUsage:
          'Illustrates bounded company-size and regional enrichment with explicit missing-field fallbacks.',
      },
      {
        demoProductSlug: 'demo-pulse-crm',
        workflowRole: 'Stage 3 & Stage 4 CRM Record & Ownership',
        illustrativeUsage:
          'Illustrates deduplicated contact/lead storage and round-robin or territory assignment.',
      },
      {
        demoProductSlug: 'demo-outreach-flow',
        workflowRole: 'Stage 5 Sales Follow-up Execution',
        illustrativeUsage:
          'Illustrates SLA-backed SDR follow-up task creation once CRM assignment completes.',
      },
      {
        demoProductSlug: 'demo-funnel-lens',
        workflowRole: 'Stage 6 Funnel Attribution Reporting',
        illustrativeUsage:
          'Illustrates speed-to-lead and stage transition logging without exposing PII.',
      },
    ],
  },
];

const PLANNED_WORKFLOW_SLOTS: readonly PlannedWorkflowSlot[] = [
  {
    id: 'planned-abm-enrichment',
    title: 'Account-Based Outbound & Waterfall Enrichment Pipeline',
    targetPhase: 'Planned (Phase 5 Roadmap)',
    plannedScopeSummary:
      'Multi-source account signal verification, suppression checks, and outbound sequence enrollment.',
    availabilityLabel: 'Planned — Not Yet Available',
  },
  {
    id: 'planned-plg-handoff',
    title: 'Product-Led Trial to Sales-Assisted Handoff',
    targetPhase: 'Planned (Phase 5 Roadmap)',
    plannedScopeSummary:
      'Product usage threshold scoring, workspace health triggers, and AE expansion alerts.',
    availabilityLabel: 'Planned — Not Yet Available',
  },
  {
    id: 'planned-crm-hygiene',
    title: 'Unified CRM Hygiene & Automated Deduplication Routine',
    targetPhase: 'Planned (Phase 5 Roadmap)',
    plannedScopeSummary:
      'Scheduled merge candidate scoring, domain normalization, and owner audit reconciliation.',
    availabilityLabel: 'Planned — Not Yet Available',
  },
  {
    id: 'planned-revops-attribution',
    title: 'Cross-Platform RevOps Funnel & Attribution Reconciliation',
    targetPhase: 'Planned (Phase 5 Roadmap)',
    plannedScopeSummary:
      'Campaign touchpoint normalization, stage conversion snapshots, and cohort pipeline audit.',
    availabilityLabel: 'Planned — Not Yet Available',
  },
];

const VALIDATED_WORKFLOWS: readonly WorkflowBlueprint[] = RAW_SYNTHETIC_WORKFLOWS.map((entry) =>
  WorkflowBlueprintSchema.parse(entry)
);

const VALIDATED_PLANNED_SLOTS: readonly PlannedWorkflowSlot[] = PLANNED_WORKFLOW_SLOTS.map((slot) =>
  PlannedWorkflowSlotSchema.parse(slot)
);

export function getSyntheticWorkflowBlueprints(): readonly WorkflowBlueprint[] {
  return VALIDATED_WORKFLOWS;
}

export function getSyntheticWorkflowBySlug(slug: string): WorkflowBlueprint | null {
  if (typeof slug !== 'string') return null;
  const normalized = slug.trim().toLowerCase();
  if (!normalized) return null;
  return VALIDATED_WORKFLOWS.find((workflow) => workflow.slug === normalized) ?? null;
}

export function getPlannedWorkflowSlots(): readonly PlannedWorkflowSlot[] {
  return VALIDATED_PLANNED_SLOTS;
}

export function resolveRelatedDemoProfiles(
  blueprint: WorkflowBlueprint
): ResolvedWorkflowDemoProfile[] {
  const resolved: ResolvedWorkflowDemoProfile[] = [];
  for (const relation of blueprint.relatedDemoProducts) {
    const product = getPrototypeDemoProductBySlug(relation.demoProductSlug);
    if (product) {
      resolved.push({
        product,
        workflowRole: relation.workflowRole,
        illustrativeUsage: relation.illustrativeUsage,
      });
    }
  }
  return resolved;
}
