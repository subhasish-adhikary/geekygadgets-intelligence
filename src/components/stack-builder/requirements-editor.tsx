'use client';

import * as React from 'react';
import { HelpCircle, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CANONICAL_GTM_CATEGORIES, type GtmCategory } from '@/types/catalogue';
import type { CapabilityId } from '@/types/capability';
import type { IntegrationMechanism, RequirementPriority } from '@/types/stack-builder';
import { CAPABILITY_ID_VALUES } from '@/lib/stack-builder/capability-taxonomy';
import {
  PRESET_RULES_VERSION,
  applyRequirementPresetEdit,
  createUserDefinedRequirement,
  type GeneratedRequirementPreset,
  type RequirementPresetEditPatch,
  type SkippedPresetRule,
} from '@/lib/stack-builder/requirement-presets';
import {
  DIRECTIONALITY_OPTIONS,
  INTEGRATION_MECHANISM_OPTIONS,
  REQUIREMENT_PRIORITY_OPTIONS,
  TRIGGER_MODEL_OPTIONS,
  getRequirementFieldErrorKey,
  type RequirementDirectionality,
  type RequirementDraftItem,
  type RequirementTriggerModel,
} from '@/lib/stack-builder/client-contract';
import { FormField, NativeSelect, NativeTextarea, buildDescribedBy } from './form-field';

export interface RequirementsEditorProps {
  rows: RequirementDraftItem[];
  onChange: (next: RequirementDraftItem[]) => void;
  skippedRules: SkippedPresetRule[];
  onResetPreset: (requirementId: string) => void;
  existingToolNames: string[];
  errors: Record<string, string>;
}

export function RequirementsEditor({
  rows,
  onChange,
  skippedRules,
  onResetPreset,
  existingToolNames,
  errors,
}: RequirementsEditorProps) {
  const [showCustomCreator, setShowCustomCreator] = React.useState(false);
  const [customCap, setCustomCap] = React.useState('');
  const [customCapabilityId, setCustomCapabilityId] = React.useState<CapabilityId | ''>('');
  const [customCategory, setCustomCategory] = React.useState<GtmCategory | ''>('');
  const [customPriority, setCustomPriority] = React.useState<RequirementPriority>('important');
  const [customContext, setCustomContext] = React.useState('');
  const [customHasIntegration, setCustomHasIntegration] = React.useState(false);
  const [customTargetTool, setCustomTargetTool] = React.useState('');
  const [customMechanisms, setCustomMechanisms] = React.useState<IntegrationMechanism[]>(['native']);
  const [customDirectionality, setCustomDirectionality] = React.useState<
    RequirementDirectionality | ''
  >('');
  const [customTriggerModel, setCustomTriggerModel] = React.useState<
    RequirementTriggerModel | ''
  >('');
  const [customErrors, setCustomErrors] = React.useState<{
    capability?: string;
    target_tool_name?: string;
    mechanisms?: string;
  }>({});
  const [expandedWhyIds, setExpandedWhyIds] = React.useState<Record<string, boolean>>({});
  const customIdCounter = React.useRef(1);

  const suggestedRows = rows.filter((r) => Boolean(r.preset));
  const userRows = rows.filter((r) => !r.preset);

  const toggleWhy = (id: string) => {
    setExpandedWhyIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const updateRowAtId = (
    reqId: string,
    updater: (row: RequirementDraftItem) => RequirementDraftItem
  ) => {
    onChange(rows.map((r) => (r.requirement.id === reqId ? updater(r) : r)));
  };

  const isCompleteIntegrationSpec = (
    spec:
      | { target_tool_name: string; acceptable_mechanisms: IntegrationMechanism[] }
      | null
      | undefined
  ): spec is { target_tool_name: string; acceptable_mechanisms: IntegrationMechanism[] } =>
    Boolean(
      spec &&
        spec.target_tool_name.trim().length > 0 &&
        spec.acceptable_mechanisms.length > 0
    );

  const handleFieldPatch = (
    row: RequirementDraftItem,
    patch: {
      capability?: string;
      category?: GtmCategory | null;
      priority?: RequirementPriority;
      required_integration?: {
        target_tool_name: string;
        acceptable_mechanisms: IntegrationMechanism[];
      } | null;
      additional_context?: string | null;
      required_directionality?: RequirementDirectionality | '';
      required_trigger_model?: RequirementTriggerModel | '';
    }
  ) => {
    const nextCapability =
      patch.capability !== undefined ? patch.capability : row.requirement.capability;
    const nextCategory =
      patch.category !== undefined ? patch.category : (row.requirement.category ?? null);
    const nextPriority =
      patch.priority !== undefined ? patch.priority : row.requirement.priority;
    const nextIntegration =
      patch.required_integration !== undefined
        ? patch.required_integration
        : (row.requirement.required_integration ?? null);
    const nextContext =
      patch.additional_context !== undefined
        ? patch.additional_context
        : row.requirement.additional_context;
    const nextDirectionality =
      patch.required_directionality !== undefined
        ? patch.required_directionality
        : row.required_directionality;
    const nextTriggerModel =
      patch.required_trigger_model !== undefined
        ? patch.required_trigger_model
        : row.required_trigger_model;

    if (!row.preset) {
      updateRowAtId(row.requirement.id, (r) => ({
        ...r,
        required_directionality: nextDirectionality,
        required_trigger_model: nextTriggerModel,
        requirement: {
          ...r.requirement,
          capability: nextCapability,
          capability_id: nextCapability === r.requirement.capability ? r.requirement.capability_id : null,
          category: nextCategory,
          priority: nextPriority,
          source: 'user_defined',
          required_integration: nextIntegration,
          ...(nextContext !== undefined ? { additional_context: nextContext } : {}),
        },
      }));
      return;
    }

    const capIsNonEmpty = nextCapability.trim().length > 0;
    const integrationComplete = isCompleteIntegrationSpec(nextIntegration);

    // Sync row.preset.requirement cleanly so cleared/transient states cannot leave stale values
    const syncedBasePreset: GeneratedRequirementPreset = {
      requirement: {
        ...row.preset.requirement,
        source: capIsNonEmpty ? row.requirement.source : 'user_defined',
        required_integration: isCompleteIntegrationSpec(
          row.requirement.required_integration
        )
          ? row.requirement.required_integration
          : null,
      },
      metadata: row.preset.metadata,
    };

    const presetPatch: RequirementPresetEditPatch = {
      category: nextCategory,
      priority: nextPriority,
      required_integration: integrationComplete ? nextIntegration : null,
      ...(capIsNonEmpty ? { capability: nextCapability } : {}),
      ...(nextContext !== undefined ? { additional_context: nextContext } : {}),
    };

    const updatedPreset = applyRequirementPresetEdit(syncedBasePreset, presetPatch);
    const finalRequirement = {
      ...updatedPreset.requirement,
      capability: capIsNonEmpty ? updatedPreset.requirement.capability : nextCapability,
      source: capIsNonEmpty ? updatedPreset.requirement.source : ('user_defined' as const),
      required_integration: nextIntegration,
    };
    const syncedPresetSnapshot: GeneratedRequirementPreset = {
      requirement: {
        ...updatedPreset.requirement,
        ...(integrationComplete || nextIntegration === null
          ? { required_integration: nextIntegration }
          : { required_integration: null }),
      },
      metadata: updatedPreset.metadata,
    };

    updateRowAtId(row.requirement.id, () => ({
      requirement: finalRequirement,
      preset: syncedPresetSnapshot,
      included: row.included,
      required_directionality: nextDirectionality,
      required_trigger_model: nextTriggerModel,
    }));
  };

  const handleAddCustomRequirement = () => {
    const nextErrors: {
      capability?: string;
      target_tool_name?: string;
      mechanisms?: string;
    } = {};
    if (!customCap.trim()) {
      nextErrors.capability = 'Enter a capability description before adding.';
    }
    if (customHasIntegration) {
      if (!customTargetTool.trim()) {
        nextErrors.target_tool_name = 'Specify a target integration tool name.';
      }
      if (customMechanisms.length === 0) {
        nextErrors.mechanisms = 'Select at least one acceptable integration mechanism.';
      }
    }
    if (
      nextErrors.capability ||
      nextErrors.target_tool_name ||
      nextErrors.mechanisms
    ) {
      setCustomErrors(nextErrors);
      return;
    }

    const newReqId = `req-user-${customIdCounter.current++}-${Date.now()}`;
    const created = createUserDefinedRequirement({
      id: newReqId,
      capability: customCap.trim(),
      capability_id: customCapabilityId || null,
      category: customCategory || null,
      priority: customPriority,
      required_integration: customHasIntegration
        ? {
            target_tool_name: customTargetTool.trim(),
            acceptable_mechanisms: [...customMechanisms],
          }
        : null,
      additional_context: customContext.trim() || null,
    });

    onChange([
      ...rows,
      {
        requirement: created,
        included: true,
        required_directionality: customHasIntegration ? customDirectionality : '',
        required_trigger_model: customHasIntegration ? customTriggerModel : '',
      },
    ]);

    setCustomCap('');
    setCustomCapabilityId('');
    setCustomCategory('');
    setCustomPriority('important');
    setCustomContext('');
    setCustomHasIntegration(false);
    setCustomTargetTool('');
    setCustomMechanisms(['native']);
    setCustomDirectionality('');
    setCustomTriggerModel('');
    setCustomErrors({});
    setShowCustomCreator(false);
  };

  const renderRequirementCard = (row: RequirementDraftItem) => {
    const req = row.requirement;
    const isPreset = Boolean(row.preset);
    const isCustomized =
      isPreset &&
      row.preset &&
      (req.source === 'user_defined' ||
        req.priority !== row.preset.metadata.default_priority ||
        (req.category ?? null) !== row.preset.metadata.default_category ||
        req.required_integration !== null ||
        Boolean(req.additional_context));
    const showWhy = Boolean(expandedWhyIds[req.id]);
    const hasInt = Boolean(req.required_integration);
    const capError = row.included
      ? errors[getRequirementFieldErrorKey(req.id, 'capability')]
      : undefined;
    const targetToolError = row.included
      ? errors[
          getRequirementFieldErrorKey(req.id, 'required_integration.target_tool_name')
        ]
      : undefined;
    const mechError = row.included
      ? errors[
          getRequirementFieldErrorKey(
            req.id,
            'required_integration.acceptable_mechanisms'
          )
        ]
      : undefined;

    return (
      <div
        key={req.id}
        data-requirement-id={req.id}
        className={`rounded-lg border p-4 space-y-4 transition-colors ${
          row.included
            ? 'border-border bg-background/50'
            : 'border-border/60 bg-muted/40'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
          <div className="flex flex-wrap items-center gap-2">
            {isPreset ? (
              <label className="inline-flex items-center gap-2 text-[15px] font-medium leading-[1.4] text-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={row.included}
                  onChange={(e) =>
                    updateRowAtId(req.id, (r) => ({ ...r, included: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring"
                />
                Include in audit
              </label>
            ) : (
              <span className="text-[13px] font-semibold text-foreground">
                Custom Requirement
              </span>
            )}

            <Badge
              variant={req.source === 'context_derived' ? 'secondary' : 'outline'}
              className="text-[13px]"
            >
              {req.source === 'context_derived'
                ? 'Context-derived preset'
                : isPreset
                  ? 'Customized (user-defined)'
                  : 'User-defined'}
            </Badge>

            <Badge variant="outline" className="text-[13px] capitalize">
              {req.priority}
            </Badge>

            {!row.included && (
              <Badge variant="outline" className="text-[13px]">
                Excluded
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {row.preset && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toggleWhy(req.id)}
                aria-expanded={showWhy}
                aria-controls={`why-preset-${req.id}`}
                className="text-[13px] text-muted-foreground hover:text-foreground"
              >
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Why suggested?
              </Button>
            )}

            {isPreset && isCustomized && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onResetPreset(req.id)}
                className="text-[13px] text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset preset
              </Button>
            )}

            {!isPreset && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onChange(rows.filter((r) => r.requirement.id !== req.id))}
                aria-label={`Remove requirement ${req.capability || req.id}`}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove
              </Button>
            )}
          </div>
        </div>

        {row.preset && showWhy && (
          <div
            id={`why-preset-${req.id}`}
            className="rounded-md border border-border bg-surface p-3 text-[13px] space-y-1.5"
          >
            <p className="text-foreground">{row.preset.metadata.rationale}</p>
            <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
              <span className="font-mono">Rule: {row.preset.metadata.rule_id}</span>
              <span>•</span>
              <span>
                Triggered by:{' '}
                {row.preset.metadata.triggered_by_fields.join(', ')}
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <FormField
            id={`req-cap-${req.id}`}
            label="Capability Description"
            required
            error={capError}
            className="lg:col-span-2"
          >
            <Input
              id={`req-cap-${req.id}`}
              value={req.capability}
              onChange={(e) => handleFieldPatch(row, { capability: e.target.value })}
              aria-invalid={Boolean(capError)}
              aria-describedby={buildDescribedBy(
                `req-cap-${req.id}`,
                false,
                Boolean(capError)
              )}
            />
          </FormField>

          <FormField id={`req-cat-${req.id}`} label="GTM Category">
            <NativeSelect
              id={`req-cat-${req.id}`}
              value={req.category ?? ''}
              onChange={(e) =>
                handleFieldPatch(row, {
                  category: (e.target.value || null) as GtmCategory | null,
                })
              }
            >
              <option value="">Uncategorized</option>
              {CANONICAL_GTM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField id={`req-priority-${req.id}`} label="Priority">
            <NativeSelect
              id={`req-priority-${req.id}`}
              value={req.priority}
              onChange={(e) =>
                handleFieldPatch(row, {
                  priority: e.target.value as RequirementPriority,
                })
              }
            >
              {REQUIREMENT_PRIORITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField
            id={`req-ctx-${req.id}`}
            label="Additional Context (Optional)"
            className="lg:col-span-2"
          >
            <NativeTextarea
              id={`req-ctx-${req.id}`}
              rows={2}
              placeholder="Team workflow constraints, reporting expectations, or compliance details..."
              value={req.additional_context ?? ''}
              onChange={(e) =>
                handleFieldPatch(row, {
                  additional_context: e.target.value,
                })
              }
            />
          </FormField>

          <div className="lg:col-span-2 space-y-3 rounded-md border border-border/70 bg-surface p-3">
            <label className="inline-flex items-center gap-2 text-[15px] font-medium leading-[1.4] text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={hasInt}
                onChange={(e) => {
                  if (e.target.checked) {
                    handleFieldPatch(row, {
                      required_integration: {
                        target_tool_name: existingToolNames[0] ?? '',
                        acceptable_mechanisms: ['native'],
                      },
                    });
                  } else {
                    handleFieldPatch(row, {
                      required_integration: null,
                      required_directionality: '',
                      required_trigger_model: '',
                    });
                  }
                }}
                className="h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring"
              />
              Requires integration with an existing/target tool
            </label>

            {hasInt && req.required_integration && (
              <div className="space-y-3 pt-1">
                <FormField
                  id={`req-int-target-${req.id}`}
                  label="Target Tool Name"
                  required
                  error={targetToolError}
                >
                  <Input
                    id={`req-int-target-${req.id}`}
                    placeholder="e.g., HubSpot CRM or Legacy CRM"
                    value={req.required_integration.target_tool_name}
                    onChange={(e) =>
                      handleFieldPatch(row, {
                        required_integration: {
                          target_tool_name: e.target.value,
                          acceptable_mechanisms:
                            req.required_integration?.acceptable_mechanisms ?? ['native'],
                        },
                      })
                    }
                    aria-invalid={Boolean(targetToolError)}
                    aria-describedby={buildDescribedBy(
                      `req-int-target-${req.id}`,
                      false,
                      Boolean(targetToolError)
                    )}
                  />
                </FormField>

                <div className="space-y-1.5">
                  <span
                    id={`req-int-mechs-label-${req.id}`}
                    className="block text-[13px] font-medium text-foreground"
                  >
                    Acceptable Mechanisms
                  </span>
                  <div
                    role="group"
                    aria-labelledby={`req-int-mechs-label-${req.id}`}
                    aria-describedby={mechError ? `req-int-mechs-${req.id}-error` : undefined}
                    className="flex flex-wrap gap-3"
                  >
                    {INTEGRATION_MECHANISM_OPTIONS.map((mech) => {
                      const checked =
                        req.required_integration?.acceptable_mechanisms.includes(
                          mech.value
                        ) ?? false;
                      return (
                        <label
                          key={mech.value}
                          className="inline-flex items-center gap-1.5 text-[13px] text-foreground cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            aria-invalid={Boolean(mechError)}
                            onChange={(e) => {
                              const prev =
                                req.required_integration?.acceptable_mechanisms ?? [];
                              const nextMechs = e.target.checked
                                ? [...prev, mech.value]
                                : prev.filter((m) => m !== mech.value);
                              handleFieldPatch(row, {
                                required_integration: {
                                  target_tool_name:
                                    req.required_integration?.target_tool_name ?? '',
                                  acceptable_mechanisms: nextMechs,
                                },
                              });
                            }}
                            className="h-3.5 w-3.5 rounded border-input text-primary focus:ring-2 focus:ring-ring"
                          />
                          {mech.label}
                        </label>
                      );
                    })}
                  </div>
                  {mechError && (
                    <p
                      id={`req-int-mechs-${req.id}-error`}
                      role="alert"
                      className="text-[13px] font-medium text-destructive"
                    >
                      {mechError}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField id={`req-dir-${req.id}`} label="Directionality (Optional)">
                    <NativeSelect
                      id={`req-dir-${req.id}`}
                      value={row.required_directionality}
                      onChange={(e) =>
                        updateRowAtId(req.id, (r) => ({
                          ...r,
                          required_directionality: e.target.value as
                            | RequirementDirectionality
                            | '',
                        }))
                      }
                    >
                      <option value="">Any / not constrained</option>
                      {DIRECTIONALITY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </NativeSelect>
                  </FormField>

                  <FormField id={`req-trig-${req.id}`} label="Trigger Model (Optional)">
                    <NativeSelect
                      id={`req-trig-${req.id}`}
                      value={row.required_trigger_model}
                      onChange={(e) =>
                        updateRowAtId(req.id, (r) => ({
                          ...r,
                          required_trigger_model: e.target.value as
                            | RequirementTriggerModel
                            | '',
                        }))
                      }
                    >
                      <option value="">Any / not constrained</option>
                      {TRIGGER_MODEL_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </NativeSelect>
                  </FormField>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <Card className="border-border bg-surface">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="text-xl sm:text-2xl leading-[1.2]">
              Requirements &amp; Suggested Presets
            </CardTitle>
            <Badge variant="outline" className="font-mono text-[13px] font-normal">
              Rules {PRESET_RULES_VERSION}
            </Badge>
          </div>
          <CardDescription>
            Deterministic presets derived from your supplied context without guessing mandatory constraints. Edit any suggestion or add custom requirements.
          </CardDescription>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setCustomErrors({});
            setShowCustomCreator((prev) => !prev);
          }}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add custom requirement
        </Button>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Custom Requirement Creator */}
        {showCustomCreator && (
          <div className="rounded-lg border border-primary/40 bg-accent/30 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-foreground">
                New User-Defined Requirement
              </h4>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowCustomCreator(false)}
              >
                Cancel
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <FormField
                id="new-req-cap"
                label="Capability Description"
                required
                error={customErrors.capability}
                className="lg:col-span-2"
              >
                <Input
                  id="new-req-cap"
                  placeholder="e.g., Automated outbound sequencing"
                  value={customCap}
                  onChange={(e) => setCustomCap(e.target.value)}
                  aria-invalid={Boolean(customErrors.capability)}
                  aria-describedby={buildDescribedBy(
                    'new-req-cap',
                    false,
                    Boolean(customErrors.capability)
                  )}
                />
              </FormField>

              <FormField id="new-req-cat" label="GTM Category">
                <NativeSelect
                  id="new-req-cat"
                  value={customCategory}
                  onChange={(e) =>
                    setCustomCategory((e.target.value || '') as GtmCategory | '')
                  }
                >
                  <option value="">Uncategorized</option>
                  {CANONICAL_GTM_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </NativeSelect>
              </FormField>

              <FormField id="new-req-cap-id" label="Canonical Capability (Optional)">
                <NativeSelect
                  id="new-req-cap-id"
                  value={customCapabilityId}
                  onChange={(e) =>
                    setCustomCapabilityId((e.target.value || '') as CapabilityId | '')
                  }
                >
                  <option value="">None / free-text only</option>
                  {CAPABILITY_ID_VALUES.map((capId) => (
                    <option key={capId} value={capId}>
                      {capId}
                    </option>
                  ))}
                </NativeSelect>
              </FormField>

              <FormField id="new-req-priority" label="Priority">
                <NativeSelect
                  id="new-req-priority"
                  value={customPriority}
                  onChange={(e) =>
                    setCustomPriority(e.target.value as RequirementPriority)
                  }
                >
                  {REQUIREMENT_PRIORITY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </NativeSelect>
              </FormField>

              <FormField
                id="new-req-ctx"
                label="Additional Context (Optional)"
                className="lg:col-span-2"
              >
                <NativeTextarea
                  id="new-req-ctx"
                  rows={2}
                  placeholder="Specific operational criteria or team constraints..."
                  value={customContext}
                  onChange={(e) => setCustomContext(e.target.value)}
                />
              </FormField>

              <div className="lg:col-span-2 space-y-3 rounded-md border border-border bg-surface p-3">
                <label className="inline-flex items-center gap-2 text-[13px] font-medium text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customHasIntegration}
                    onChange={(e) => setCustomHasIntegration(e.target.checked)}
                    className="h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring"
                  />
                  Requires integration with a tool
                </label>

                {customHasIntegration && (
                  <div className="space-y-3">
                    <FormField
                      id="new-req-target"
                      label="Target Tool Name"
                      required
                      error={customErrors.target_tool_name}
                    >
                      <Input
                        id="new-req-target"
                        placeholder="e.g., HubSpot CRM"
                        value={customTargetTool}
                        onChange={(e) => setCustomTargetTool(e.target.value)}
                        aria-invalid={Boolean(customErrors.target_tool_name)}
                        aria-describedby={buildDescribedBy(
                          'new-req-target',
                          false,
                          Boolean(customErrors.target_tool_name)
                        )}
                      />
                    </FormField>

                    <div className="space-y-1.5">
                      <span
                        id="new-req-mechs-label"
                        className="block text-[13px] font-medium text-foreground"
                      >
                        Acceptable Mechanisms
                      </span>
                      <div
                        role="group"
                        aria-labelledby="new-req-mechs-label"
                        aria-describedby={
                          customErrors.mechanisms ? 'new-req-mechs-error' : undefined
                        }
                        className="flex flex-wrap gap-3"
                      >
                        {INTEGRATION_MECHANISM_OPTIONS.map((mech) => (
                          <label
                            key={mech.value}
                            className="inline-flex items-center gap-1.5 text-[13px] text-foreground cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={customMechanisms.includes(mech.value)}
                              aria-invalid={Boolean(customErrors.mechanisms)}
                              onChange={(e) =>
                                setCustomMechanisms((prev) =>
                                  e.target.checked
                                    ? [...prev, mech.value]
                                    : prev.filter((m) => m !== mech.value)
                                )
                              }
                              className="h-3.5 w-3.5 rounded border-input text-primary focus:ring-2 focus:ring-ring"
                            />
                            {mech.label}
                          </label>
                        ))}
                      </div>
                      {customErrors.mechanisms && (
                        <p
                          id="new-req-mechs-error"
                          role="alert"
                          className="text-[13px] font-medium text-destructive"
                        >
                          {customErrors.mechanisms}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <FormField id="new-req-dir" label="Directionality">
                        <NativeSelect
                          id="new-req-dir"
                          value={customDirectionality}
                          onChange={(e) =>
                            setCustomDirectionality(
                              e.target.value as RequirementDirectionality | ''
                            )
                          }
                        >
                          <option value="">Any / unspecified</option>
                          {DIRECTIONALITY_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </NativeSelect>
                      </FormField>
                      <FormField id="new-req-trig" label="Trigger Model">
                        <NativeSelect
                          id="new-req-trig"
                          value={customTriggerModel}
                          onChange={(e) =>
                            setCustomTriggerModel(
                              e.target.value as RequirementTriggerModel | ''
                            )
                          }
                        >
                          <option value="">Any / unspecified</option>
                          {TRIGGER_MODEL_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </NativeSelect>
                      </FormField>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="button" size="sm" onClick={handleAddCustomRequirement}>
                Add requirement to audit
              </Button>
            </div>
          </div>
        )}

        {/* Suggested Presets */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>
              Suggested Context-Derived Presets ({suggestedRows.length})
            </span>
          </div>

          {suggestedRows.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-background/50 p-4 text-[13px] text-muted-foreground">
              Select a GTM motion (and optionally company stage and GTM team size) above to generate transparent category requirement presets.
            </div>
          ) : (
            <div className="space-y-3">
              {rows.map((row) =>
                row.preset ? renderRequirementCard(row) : null
              )}
            </div>
          )}
        </div>

        {/* User-defined Requirements */}
        {userRows.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">
              Custom User-Defined Requirements ({userRows.length})
            </h4>
            <div className="space-y-3">
              {rows.map((row) =>
                !row.preset ? renderRequirementCard(row) : null
              )}
            </div>
          </div>
        )}

        {/* Skipped Preset Rules Transparency */}
        {skippedRules.length > 0 && (
          <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-2">
            <h4 className="text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
              Preset Rules Not Triggered ({skippedRules.length})
            </h4>
            <ul className="space-y-1.5 text-[13px] text-muted-foreground">
              {skippedRules.map((rule) => (
                <li key={rule.rule_id}>
                  <strong className="text-foreground">{rule.category}:</strong>{' '}
                  {rule.reason}{' '}
                  <span className="font-mono text-[13px]">
                    (missing: {rule.missing_fields.join(', ')})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
