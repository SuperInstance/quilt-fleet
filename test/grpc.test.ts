import { describe, it, expect, vi } from 'vitest';
import { EventEmitter } from 'node:events';
import { createGrpcServer } from '../src/api/grpc';

describe('gRPC Subscribe', () => {
  it('forwards manager updates for the subscribed cell until cancelled', async () => {
    const subscriptions = Object.assign(new EventEmitter(), { unsubscribe: vi.fn() });
    const uri = 'quilt://srv/sheet#cell';
    const fleet = { subscriptions, subscribe: async () => ({ id: 'sub-1', uri }) };
    const call = Object.assign(new EventEmitter(), { request: { uri }, write: vi.fn() });

    createGrpcServer(fleet as any).subscribe(call);
    await new Promise(r => setTimeout(r, 0));

    subscriptions.emit('update', { uri, value: 42, version: 1, ts: 5 });
    subscriptions.emit('update', { uri: 'quilt://srv/sheet#other', value: 0, version: 1, ts: 6 });
    expect(call.write.mock.calls).toEqual([[{ uri, value_json: '42', version: 1, ts_ms: 5 }]]);

    call.emit('cancelled');
    expect(subscriptions.unsubscribe).toHaveBeenCalledWith('sub-1');
    expect(subscriptions.listenerCount('update')).toBe(0);
  });
});
