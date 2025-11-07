export const ENV = {
    NODE_ENV: process.env.NODE_ENV,
    APP_ENV: process.env.NEXT_PUBLIC_ENVIRONMENT,
    API_BASE_URL:
      process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3000/api",
    IS_DEV: process.env.NODE_ENV === "development",
    IS_PROD: process.env.NODE_ENV === "production",
  };
  