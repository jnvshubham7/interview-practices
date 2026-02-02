"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StructuredLogger = exports.EventService = exports.RateLimitService = exports.ValidationService = exports.CacheService = exports.TransactionService = exports.SoftDeleteService = exports.AuditService = exports.FilterService = exports.PaginatedService = void 0;
class PaginatedService {
    items = Array.from({ length: 100 }, (_, i) => ({ id: i + 1 }));
    paginate(items, options) {
        const total = items.length;
        const paginatedItems = items.slice(options.skip, options.skip + options.limit);
        const totalPages = Math.ceil(total / options.limit);
        return {
            data: paginatedItems,
            total,
            page: options.page,
            limit: options.limit,
            totalPages,
        };
    }
}
exports.PaginatedService = PaginatedService;
class FilterService {
    apply(items, filters) {
        let result = items;
        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            result = result.filter((item) => Object.values(item).some((value) => String(value).toLowerCase().includes(searchLower)));
        }
        if (filters.status) {
            result = result.filter((item) => item.status === filters.status);
        }
        if (filters.sortBy) {
            result.sort((a, b) => {
                const aVal = a[filters.sortBy];
                const bVal = b[filters.sortBy];
                const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
                return filters.sortOrder === 'asc' ? comparison : -comparison;
            });
        }
        return result;
    }
}
exports.FilterService = FilterService;
class AuditService {
    logs = [];
    log(action, entity, entityId, userId, changes) {
        const log = {
            id: Math.random().toString(),
            action,
            entity,
            entityId,
            userId,
            changes,
            timestamp: new Date(),
        };
        this.logs.push(log);
        return log;
    }
    getEntityHistory(entity, entityId) {
        return this.logs.filter((log) => log.entity === entity && log.entityId === entityId);
    }
}
exports.AuditService = AuditService;
class SoftDeleteService {
    items = [];
    create(name) {
        const item = {
            id: Math.random().toString(),
            name,
        };
        this.items.push(item);
        return item;
    }
    findActive() {
        return this.items.filter((item) => !item.deletedAt);
    }
    findAll() {
        return this.items;
    }
    softDelete(id) {
        const item = this.items.find((i) => i.id === id);
        if (item) {
            item.deletedAt = new Date();
        }
    }
    restore(id) {
        const item = this.items.find((i) => i.id === id);
        if (item) {
            delete item.deletedAt;
        }
    }
}
exports.SoftDeleteService = SoftDeleteService;
class TransactionService {
    async executeInTransaction(callback) {
        console.log('Transaction started');
        try {
            const result = await callback();
            console.log('Transaction committed');
            return result;
        }
        catch (error) {
            console.log('Transaction rolled back');
            throw error;
        }
    }
}
exports.TransactionService = TransactionService;
class CacheService {
    cache = new Map();
    set(key, value, ttl = 60000) {
        this.cache.set(key, {
            value,
            ttl: Date.now() + ttl,
        });
    }
    get(key) {
        const entry = this.cache.get(key);
        if (!entry) {
            return null;
        }
        if (Date.now() > entry.ttl) {
            this.cache.delete(key);
            return null;
        }
        return entry.value;
    }
    remove(key) {
        this.cache.delete(key);
    }
    clear() {
        this.cache.clear();
    }
    async getOrSet(key, loader, ttl) {
        const cached = this.get(key);
        if (cached) {
            return cached;
        }
        const value = await loader();
        this.set(key, value, ttl);
        return value;
    }
}
exports.CacheService = CacheService;
class ValidationService {
    findChanges(oldData, newData) {
        const changes = {};
        for (const key in newData) {
            if (oldData[key] !== newData[key]) {
                changes[key] = {
                    old: oldData[key],
                    new: newData[key],
                };
            }
        }
        return changes;
    }
    isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    isStrongPassword(password) {
        const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return regex.test(password);
    }
    sanitize(input) {
        return input
            .trim()
            .replace(/[<>]/g, '')
            .substring(0, 1000);
    }
}
exports.ValidationService = ValidationService;
class RateLimitService {
    config;
    clients = new Map();
    constructor(config) {
        this.config = config;
    }
    isAllowed(clientId) {
        const now = Date.now();
        const clientData = this.clients.get(clientId);
        if (!clientData || now > clientData.resetTime) {
            this.clients.set(clientId, {
                count: 1,
                resetTime: now + this.config.windowMs,
            });
            return true;
        }
        if (clientData.count < this.config.maxRequests) {
            clientData.count++;
            return true;
        }
        return false;
    }
    getRemaining(clientId) {
        const clientData = this.clients.get(clientId);
        if (!clientData || Date.now() > clientData.resetTime) {
            return this.config.maxRequests;
        }
        return Math.max(0, this.config.maxRequests - clientData.count);
    }
    getResetTime(clientId) {
        const clientData = this.clients.get(clientId);
        return clientData?.resetTime || Date.now();
    }
}
exports.RateLimitService = RateLimitService;
class EventService {
    handlers = new Map();
    emit(event, data) {
        const eventHandlers = this.handlers.get(event);
        if (eventHandlers) {
            eventHandlers.forEach((handler) => handler(data));
        }
    }
    on(event, handler) {
        if (!this.handlers.has(event)) {
            this.handlers.set(event, []);
        }
        this.handlers.get(event).push(handler);
    }
    once(event, handler) {
        const wrappedHandler = (data) => {
            handler(data);
            this.off(event, wrappedHandler);
        };
        this.on(event, wrappedHandler);
    }
    off(event, handler) {
        const handlers = this.handlers.get(event);
        if (handlers) {
            const index = handlers.indexOf(handler);
            if (index > -1) {
                handlers.splice(index, 1);
            }
        }
    }
}
exports.EventService = EventService;
class StructuredLogger {
    context = {};
    setContext(context) {
        this.context = { ...this.context, ...context };
    }
    clearContext() {
        this.context = {};
    }
    log(message, data) {
        console.log(JSON.stringify({
            timestamp: new Date().toISOString(),
            level: 'INFO',
            message,
            context: this.context,
            data,
        }));
    }
    error(message, error, data) {
        console.error(JSON.stringify({
            timestamp: new Date().toISOString(),
            level: 'ERROR',
            message,
            error: error?.message,
            stack: error?.stack,
            context: this.context,
            data,
        }));
    }
    warn(message, data) {
        console.warn(JSON.stringify({
            timestamp: new Date().toISOString(),
            level: 'WARN',
            message,
            context: this.context,
            data,
        }));
    }
}
exports.StructuredLogger = StructuredLogger;
//# sourceMappingURL=COMMON_PATTERNS.js.map