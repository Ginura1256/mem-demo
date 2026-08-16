import { Redis } from "@upstash/redis";

/**
 * Singleton instance for Upstash Redis client used for distributed rate limiting
 * and fast session state caching across edge runtime nodes.
 */
export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || "https://fake-redis-instance.upstash.io",
  token: process.env.UPSTASH_REDIS_REST_TOKEN || "fake-token",
});
