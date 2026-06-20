import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const freeRatelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "1d"),
});

export const proRatelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, "1d"),
});
