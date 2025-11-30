// Utility to extract meaningful error messages from backend responses

/**
 * Backend API Response structure from GlobalExceptionHandler
 */
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: {
    code: string;
    description: string;
    details?: Record<string, string> | any;
  };
  timestamp: string;
}

export interface BackendError {
  response?: {
    data?: ApiResponse;
  };
  message?: string;
}

/**
 * Extracts user-friendly error message from backend error response
 * Handles the standardized ApiResponse format from GlobalExceptionHandler
 */
export function extractErrorMessage(error: BackendError): string {
  // Check if we have a response
  if (!error.response?.data) {
    return error.message || 'An unexpected error occurred';
  }

  const apiResponse = error.response.data;

  // Handle ApiResponse with error.details containing field errors (validation errors)
  if (apiResponse.error?.details && typeof apiResponse.error.details === 'object') {
    const fieldErrors = apiResponse.error.details as Record<string, string>;
    const errorMessages = Object.values(fieldErrors);
    
    // If there's only one field error, return it directly
    if (errorMessages.length === 1) {
      return errorMessages[0];
    }
    
    // If there are multiple field errors, return the first one with a hint
    if (errorMessages.length > 1) {
      return `${errorMessages[0]} (and ${errorMessages.length - 1} more validation error${errorMessages.length > 2 ? 's' : ''})`;
    }
  }

  // Handle ApiResponse with error.description
  if (apiResponse.error?.description) {
    return apiResponse.error.description;
  }

  // Handle ApiResponse with just message
  if (apiResponse.message) {
    return apiResponse.message;
  }

  // Fallback
  return 'An error occurred. Please try again.';
}

/**
 * Extracts multiple field-specific validation errors
 * Useful for displaying errors next to form fields
 * Returns a map of fieldName -> errorMessage
 */
export function extractFieldErrors(error: BackendError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  if (!error.response?.data) {
    return fieldErrors;
  }

  const apiResponse = error.response.data;

  // Handle ApiResponse with error.details containing field errors
  if (apiResponse.error?.details && typeof apiResponse.error.details === 'object') {
    return apiResponse.error.details as Record<string, string>;
  }

  return fieldErrors;
}

