import { NextResponse } from 'next/server';
import {
  StackBuilderOrchestrationRequestSchema,
  runStackAuditWorkflow,
  type StackBuilderOrchestrationError,
  type StackBuilderValidationIssue,
} from '@/lib/stack-builder/orchestrator';
import {
  ClientSafeAuditErrorResponseSchema,
  projectClientSafeAuditResponse,
  type ClientSafeAuditErrorResponse,
} from '@/lib/stack-builder/audit-response';

export const runtime = 'nodejs';

const GENERIC_INVARIANT_ERROR_MESSAGE =
  'Audit execution failed internal consistency verification.';
const GENERIC_INTERNAL_ERROR_MESSAGE =
  'An unexpected internal error occurred while running the stack audit.';

const RESPONSE_HEADERS = {
  'Cache-Control': 'no-store',
} as const;

function sanitizeValidationMessage(raw: string): string {
  const firstLine = raw.split(/\r?\n/)[0]?.trim() || 'Validation failed.';
  return firstLine.replace(
    /[A-Za-z]:\\[^\s]+|\/(?:Users|home|var|tmp|src|app)\/[^\s]+/g,
    '[redacted-path]'
  );
}

function buildErrorResponse(
  status: number,
  payload: ClientSafeAuditErrorResponse
): NextResponse<ClientSafeAuditErrorResponse> {
  const validated = ClientSafeAuditErrorResponseSchema.parse(payload);
  return NextResponse.json(validated, {
    status,
    headers: RESPONSE_HEADERS,
  });
}

function mapValidationIssues(
  issues: StackBuilderValidationIssue[] | undefined
): StackBuilderValidationIssue[] | undefined {
  if (!issues || issues.length === 0) return undefined;
  return issues.map((issue) => ({
    path: issue.path || '<root>',
    message: sanitizeValidationMessage(issue.message),
  }));
}

function mapOrchestrationError(
  error: StackBuilderOrchestrationError
): NextResponse<ClientSafeAuditErrorResponse> {
  switch (error.code) {
    case 'VALIDATION_ERROR':
      return buildErrorResponse(400, {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: sanitizeValidationMessage(error.message),
          issues: mapValidationIssues(error.issues),
        },
      });
    case 'INVARIANT_ERROR':
      return buildErrorResponse(500, {
        ok: false,
        error: {
          code: 'INVARIANT_ERROR',
          message: GENERIC_INVARIANT_ERROR_MESSAGE,
        },
      });
    case 'INTERNAL_ERROR':
    default:
      return buildErrorResponse(500, {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: GENERIC_INTERNAL_ERROR_MESSAGE,
        },
      });
  }
}

function isPlainJsonObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function POST(request: Request): Promise<NextResponse> {
  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return buildErrorResponse(400, {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Unable to read request body.',
      },
    });
  }

  if (rawText.trim().length === 0) {
    return buildErrorResponse(400, {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Request body must be a valid JSON object.',
      },
    });
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawText);
  } catch {
    return buildErrorResponse(400, {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Malformed JSON request body.',
      },
    });
  }

  if (!isPlainJsonObject(parsedBody)) {
    return buildErrorResponse(400, {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Request body must be a JSON object.',
      },
    });
  }

  try {
    const boundaryValidation = StackBuilderOrchestrationRequestSchema.safeParse(parsedBody);
    if (!boundaryValidation.success) {
      return buildErrorResponse(400, {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid Stack Builder audit request.',
          issues: boundaryValidation.error.issues.map((issue) => ({
            path: issue.path.map(String).join('.') || '<root>',
            message: sanitizeValidationMessage(issue.message),
          })),
        },
      });
    }

    const outcome = runStackAuditWorkflow(parsedBody);
    if (!outcome.ok) {
      return mapOrchestrationError(outcome.error);
    }

    const projected = projectClientSafeAuditResponse(outcome.result);
    if (!projected.ok) {
      return buildErrorResponse(500, {
        ok: false,
        error: {
          code: 'INVARIANT_ERROR',
          message: GENERIC_INVARIANT_ERROR_MESSAGE,
        },
      });
    }

    return NextResponse.json(projected.data, {
      status: 200,
      headers: RESPONSE_HEADERS,
    });
  } catch {
    return buildErrorResponse(500, {
      ok: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: GENERIC_INTERNAL_ERROR_MESSAGE,
      },
    });
  }
}
