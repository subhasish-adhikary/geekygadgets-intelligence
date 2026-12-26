/**
 * Shared capability type contract.
 *
 * The canonical ID union lives here so that shared types do not depend on
 * implementation modules. Runtime values and Zod validation remain in
 * `src/lib/stack-builder/capability-taxonomy.ts`.
 */

export type CapabilityId =
  | 'crm.pipeline'
  | 'crm.contact_management'
  | 'crm.deal_management'
  | 'sales.email_sequencing'
  | 'sales.outbound'
  | 'prospecting.contact_enrichment'
  | 'prospecting.firmographic'
  | 'marketing.email_automation'
  | 'marketing.abm'
  | 'automation.workflow_execution'
  | 'automation.webhook'
  | 'analytics.funnel_analysis'
  | 'analytics.attribution'
  | 'analytics.product'
  | 'integration.api_access'
  | 'integration.webhook'
  | 'integration.ipaas';
