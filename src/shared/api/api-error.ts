import type { components } from './generated/schema'

export type ApiErrorPayload = components['schemas']['ApiErrorDetail']

export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly details?: Record<string, unknown>
  readonly requestId?: string

  constructor(params: {
    status: number
    code: string
    message: string
    details?: Record<string, unknown>
    requestId?: string
  }) {
    super(params.message)
    this.name = 'ApiError'
    this.status = params.status
    this.code = params.code
    this.details = params.details
    this.requestId = params.requestId
  }

  static async fromResponse(response: Response): Promise<ApiError> {
    try {
      const json = (await response.json()) as Partial<components['schemas']['ApiErrorEnvelope']>
      if (json.error && typeof json.error.message === 'string') {
        return new ApiError({
          status: response.status,
          code: json.error.code ?? `HTTP_${response.status}`,
          message: json.error.message,
          details: json.error.details,
          requestId: json.error.requestId,
        })
      }
    } catch {
      // Non-JSON error bodies fall back to status text.
    }

    return new ApiError({
      status: response.status,
      code: `HTTP_${response.status}`,
      message: response.statusText || 'Request failed',
    })
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}
