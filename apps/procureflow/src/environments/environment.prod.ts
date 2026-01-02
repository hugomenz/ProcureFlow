/**
 * Production environment configuration.
 * In a real deployment, apiBaseUrl should be configured via environment variables
 * or CI/CD pipeline to point to the production API server.
 */
export const environment = {
  production: true,
  apiBaseUrl: '/api'  // Use relative path for production, assumes reverse proxy setup
};
