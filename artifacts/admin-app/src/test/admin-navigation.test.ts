import { describe, expect, it } from 'vitest';

import {
  ADMIN_WORKSPACE_COUNTS,
  NAV_GROUPS,
  NAV_LOOKUP,
  WORKSPACE_STATUS_LABELS,
  WORKSPACE_STATUS_OPTIONS,
} from '@/app/nav/navigation';

describe('admin navigation roadmap', () => {
  const items = NAV_GROUPS.flatMap((group) => group.items);

  it('keeps the complete admin information architecture visible', () => {
    expect(NAV_GROUPS.map((group) => group.id)).toEqual([
      'overview', 'content', 'tests', 'web-app', 'mobile-app', 'commerce', 'users', 'analytics', 'settings',
    ]);
    expect(items).toHaveLength(52);
    expect(items.map((item) => item.label)).toEqual(expect.arrayContaining([
      'Question Studio', 'Upload Queue', 'Notes Studio', 'Notes Studio v2', 'Content Review', 'Learning Resources', 'Current Affairs', 'Coverage Planner', 'Sections & Topics',
      'Test Series', 'Exam Blueprints', 'Publishing Calendar', 'Exam Page Builder', 'Layout Composer', 'Home Management', 'Promotions & Ads', 'Notifications', 'Packages', 'Refunds', 'Students', 'Admin Team',
      'Platform Overview', 'Question Analytics', 'System Health', 'Request Failures', 'Languages', 'Roles & Permissions', 'Audit Logs',
    ]));
  });

  it('supports every roadmap status with explicit occupancy', () => {
    expect(WORKSPACE_STATUS_OPTIONS.map((entry) => entry.status)).toEqual([
      'live', 'in_progress', 'planned',
    ]);
    expect(WORKSPACE_STATUS_LABELS).toEqual({
      live: 'Live',
      in_progress: 'In progress',
      planned: 'Planned',
    });
  });

  it('has unique paths and complete roadmap metadata', () => {
    const paths = items.map((item) => item.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const item of items) {
      expect(NAV_LOOKUP[item.path]).toBe(item);
      expect(WORKSPACE_STATUS_LABELS[item.status]).toBeTruthy();
      expect(item.summary.trim().length).toBeGreaterThan(20);
      if (item.status !== 'live') expect(item.milestone?.trim().length).toBeGreaterThan(20);
    }
  });

  it('marks only canonical workspaces live', () => {
    expect(items.filter((item) => item.status === 'live').map((item) => item.path)).toEqual([
      '/dashboard',
      '/content/questions/generate',
      '/content/question-uploads',
      '/content/notes-studio-v2',
      '/content/questions',
      '/content/review',
      '/content/learning-resources',
      '/content/current-affairs',
      '/content/coverage',
      '/content/taxonomy',
      '/content/media',
      '/tests',
      '/tests/series',
      '/tests/blueprints',
      '/tests/calendar',
      '/web/exam-pages',
      '/mobile/screens',
      '/mobile/home',
      '/mobile/promotions',
      '/mobile/notifications',
      '/mobile/content-planning',
      '/mobile/configuration',
      '/mobile/analytics',
      '/commerce/packages',
      '/commerce/orders',
      '/commerce/refunds',
      '/commerce/coupons',
      '/commerce/entitlements',
      '/users/students',
      '/users/attempts',
      '/users/attempt-investigations',
      '/users/attempt-exports',
      '/users/recovery',
      '/users/team',
      '/analytics/overview',
      '/analytics/business',
      '/analytics/tests',
      '/analytics/tests/quality',
      '/analytics/questions',
      '/analytics/questions/quality',
      '/analytics/content-quality',
      '/analytics/system-health',
      '/analytics/request-failures',
      '/settings/exam-config',
      '/settings/languages',
      '/settings/roles',
      '/settings/audit-logs',
    ]);
    expect(items.filter((item) => item.status === 'in_progress').map((item) => item.path)).toEqual([
      '/content/notes-studio',
      '/users/support',
    ]);
    expect(ADMIN_WORKSPACE_COUNTS).toEqual({ live: 47, in_progress: 2, planned: 3 });
  });

  it('protects canonical operations with read permissions', () => {
    expect(NAV_LOOKUP['/content/question-uploads']?.permission).toBe('content.questions.read');
    expect(NAV_LOOKUP['/content/notes-studio']?.permission).toBe('content.questions.read');
    expect(NAV_LOOKUP['/content/notes-studio-v2']?.permission).toBe('content.questions.read');
    expect(NAV_LOOKUP['/content/review']?.permission).toBe('content.questions.read');
    expect(NAV_LOOKUP['/content/learning-resources']?.permission).toBe('content.questions.read');
    expect(NAV_LOOKUP['/content/current-affairs']?.permission).toBe('content.questions.read');
    expect(NAV_LOOKUP['/content/coverage']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/content/taxonomy']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/content/media']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/tests/series']?.permission).toBe('tests.read');
    expect(NAV_LOOKUP['/tests/blueprints']?.permission).toBe('tests.read');
    expect(NAV_LOOKUP['/tests/calendar']?.permission).toBe('tests.read');
    expect(NAV_LOOKUP['/web/exam-pages']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/mobile/screens']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/mobile/home']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/mobile/promotions']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/mobile/notifications']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/mobile/content-planning']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/mobile/configuration']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/mobile/analytics']?.permission).toBe('content.taxonomy.read');
    expect(NAV_LOOKUP['/commerce/refunds']?.permission).toBe('commerce.orders.read');
    expect(NAV_LOOKUP['/users/students']?.permission).toBe('users.students.read');
    expect(NAV_LOOKUP['/users/support']?.permission).toBe('users.students.read');
    expect(NAV_LOOKUP['/users/team']?.permission).toBe('users.admins.read');
    expect(NAV_LOOKUP['/analytics/system-health']?.permission).toBe('jobs.read');
    expect(NAV_LOOKUP['/analytics/request-failures']?.permission).toBe('jobs.read');
    expect(NAV_LOOKUP['/settings/languages']?.permission).toBe('content.translations.read');
    expect(NAV_LOOKUP['/settings/roles']?.permission).toBe('settings.roles.manage');
    expect(NAV_LOOKUP['/settings/audit-logs']?.permission).toBe('audit.read');
  });
});
