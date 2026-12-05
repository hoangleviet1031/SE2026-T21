import { describe, expect, it } from 'vitest';
import { AdminAccountError, AuthError, NetworkError, NotMemberError, ServerError } from './api';
import { classifySyncError } from './syncFailure';

describe('classifySyncError (design §8)', () => {
  it('mất mạng: im lặng, như offline', () => {
    expect(classifySyncError(new NetworkError('timeout'))).toBe('quiet');
  });

  it('5xx ở /me, forms, pull: ghi lại và đi tiếp tổ chức sau', () => {
    expect(classifySyncError(new ServerError('GET /api/records 500'))).toBe('server');
  });

  it('401 và tài khoản admin: dừng vòng, màn hình Đăng nhập lo phần báo', () => {
    expect(classifySyncError(new AuthError('hết hạn'))).toBe('stop');
    expect(classifySyncError(new AdminAccountError())).toBe('stop');
  });

  it('lỗi lạ và 403 not_member (engine tự xử lý riêng): không phân loại, ném tiếp', () => {
    expect(classifySyncError(new Error('IndexedDB lỗi'))).toBe('unknown');
    expect(classifySyncError(new NotMemberError('p'))).toBe('unknown');
  });
});
