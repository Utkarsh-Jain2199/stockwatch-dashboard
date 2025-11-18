import NodeCache from 'node-cache';

class CacheService {
  private cache: NodeCache;
  
  constructor() {
    this.cache = new NodeCache({ 
      stdTTL: 15,
      checkperiod: 20
    });
  }
  
  get<T>(key: string): T | undefined {
    return this.cache.get<T>(key);
  }
  
  set<T>(key: string, value: T, ttl?: number): boolean {
    return this.cache.set(key, value, ttl || 15);
  }
  
  has(key: string): boolean {
    return this.cache.has(key);
  }
  
  delete(key: string): number {
    return this.cache.del(key);
  }
  
  flush(): void {
    this.cache.flushAll();
  }
  
  getStats() {
    return this.cache.getStats();
  }
}

export const cache = new CacheService();
