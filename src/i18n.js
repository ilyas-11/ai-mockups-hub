const dictionaries = {
  en: {
    brand: 'AI Mockups Hub', clubLogo: 'Club logo', workspace: 'RESEARCH WORKSPACE', search: 'Search projects...', add: 'Add project',
    signIn: 'Sign in', signOut: 'Sign out', viewer: 'Viewer', editor: 'Editor', admin: 'Admin', language: 'Language',
    title: 'Ideas in motion.', intro: 'A shared space for the experiments, prototypes, and ideas shaping what comes next.',
    stats: ['Total projects', 'Ready for demo', 'Tools in use', 'Supervisors'], statsHints: ['across all projects', 'ready to explore', 'in the stack', 'guiding the work'],
    collection: 'THE COLLECTION', explore: 'Explore projects', recent: 'RECENTLY UPDATED', filters: 'Filters',
    allStatuses: 'All statuses', allSupervisors: 'All supervisors', allTools: 'All tools', resetFilters: 'Reset filters',
    noProjects: 'No projects found', noProjectsHint: 'Try adjusting your search or filters.', loading: 'Loading projects...',
    projectsUnavailable: 'Projects are unavailable', retry: 'Retry', refresh: 'Refresh projects', showing: 'SHOWING', of: 'OF',
    contributeTitle: 'Built by the team, for the team.', contributeText: 'Explore ideas and prototypes shared by the lab.', eyebrow: 'AI RESEARCH & DEVELOPMENT / PROJECT DIRECTORY', projectsCount: 'PROJECTS', exploreBuildShare: 'EXPLORE · BUILD · SHARE', supabase: 'SUPABASE', footer: 'AI · RESEARCH',
    details: 'Project details', edit: 'Edit', delete: 'Delete', close: 'Close', overview: 'Overview', goal: 'THE GOAL',
    architecture: 'Architecture & flow', modelDataset: 'Model & dataset', modelNotes: 'MODEL NOTES', datasetNotes: 'DATASET NOTES',
    techStack: 'TECH STACK', contributors: 'CONTRIBUTORS', links: 'PROJECT LINKS', supervisor: 'SUPERVISOR',
    repo: 'Repository', demo: 'Live demo', docs: 'Documentation', modelCard: 'Model card', noLinks: 'No links have been added yet.',
    image: 'Project image', imageUnavailable: 'Image preview unavailable.', diagramUnavailable: 'Diagram preview unavailable.',
    addTitle: 'Document a new project', editTitle: 'Edit project details', addIntro: 'Capture the essentials now. You can fill in the rest as the project evolves.',
    projectDetails: 'PROJECT DETAILS', teamStack: 'TEAM & STACK', projectImage: 'PROJECT IMAGE', notesLinks: 'NOTES & LINKS',
    category: 'Category', summary: 'Short summary', description: 'Full description', version: 'Version', status: 'Status',
    titleLabel: 'Project title', goalLabel: 'Problem / goal', contributorsLabel: 'Contributors', toolsLabel: 'Tools & technologies',
    diagramPath: 'Diagram path', imageUrl: 'Existing image URL or public path', uploadImage: 'Upload a new image',
    modelNotesLabel: 'Model notes', datasetNotesLabel: 'Dataset notes', repoUrl: 'Repository URL', demoUrl: 'Demo URL', docsUrl: 'Documentation URL', modelCardUrl: 'Model card URL',
    required: 'Required fields', cancel: 'Cancel', save: 'Save changes', copy: 'Copy', copied: 'Copied',
    loginTitle: 'Sign in to the workspace', email: 'Email address', password: 'Password', login: 'Sign in', projectAdded: 'Project added to the workspace.', projectSaved: 'Project changes saved.', projectDeleted: 'Project deleted.',
    loginHint: 'Accounts are created by a workspace administrator.', loginError: 'Could not sign in. Check the email and password.', permissionError: 'Your account does not have permission for this action.', schemaMissing: 'The project database setup is incomplete. Ask an administrator to run supabase/schema.sql.', requestError: 'The request could not be completed. Please try again.',
    adminSettings: 'Workspace settings', logoUrl: 'Club logo URL', clubName: 'Club name', saveSettings: 'Save settings',
    memberRoles: 'Member roles', userId: 'User ID', role: 'Role', updateRole: 'Update role', settingsSaved: 'Settings saved.',
    roleSaved: 'Member role updated.', adminOnly: 'Administrator access required.',
    statuses: { 'Ready for Demo': 'Ready for demo', 'In Progress': 'In progress', Archived: 'Archived' },
    empty: 'Not specified', unassigned: 'Unassigned', input: 'INPUT', model: 'MODEL', output: 'OUTPUT', recently: 'Recently'
  },
  ar: {
    brand: 'منصة نماذج الذكاء الاصطناعي', clubLogo: 'شعار النادي', workspace: 'مساحة البحث والتطوير', search: 'ابحث في المشاريع...', add: 'إضافة مشروع',
    signIn: 'تسجيل الدخول', signOut: 'تسجيل الخروج', viewer: 'مشاهد', editor: 'محرر', admin: 'مدير', language: 'اللغة',
    title: 'أفكار تتحول إلى واقع.', intro: 'مساحة مشتركة لتجارب الفريق ونماذجه الأولية وأفكاره القادمة.',
    stats: ['إجمالي المشاريع', 'جاهز للعرض', 'الأدوات المستخدمة', 'المشرفون'], statsHints: ['في جميع المشاريع', 'جاهز للاستكشاف', 'ضمن التقنيات', 'يقودون العمل'],
    collection: 'مجموعة المشاريع', explore: 'استكشف المشاريع', recent: 'آخر تحديث', filters: 'عوامل التصفية',
    allStatuses: 'كل الحالات', allSupervisors: 'كل المشرفين', allTools: 'كل الأدوات', resetFilters: 'إعادة التصفية',
    noProjects: 'لم يتم العثور على مشاريع', noProjectsHint: 'جرّب تغيير كلمات البحث أو عوامل التصفية.', loading: 'جارٍ تحميل المشاريع...',
    projectsUnavailable: 'المشاريع غير متاحة', retry: 'إعادة المحاولة', refresh: 'تحديث المشاريع', showing: 'عرض', of: 'من',
    contributeTitle: 'نبنيها معًا، ونشاركها معًا.', contributeText: 'استكشف أفكار الفريق ونماذجه الأولية.', eyebrow: 'بحث وابتكار في الذكاء الاصطناعي / دليل المشاريع', projectsCount: 'مشروع', exploreBuildShare: 'استكشف · ابنِ · شارك', supabase: 'قاعدة البيانات', footer: 'الذكاء الاصطناعي · البحث',
    details: 'تفاصيل المشروع', edit: 'تعديل', delete: 'حذف', close: 'إغلاق', overview: 'نظرة عامة', goal: 'الهدف',
    architecture: 'المعمارية وتدفق العمل', modelDataset: 'النموذج والبيانات', modelNotes: 'ملاحظات النموذج', datasetNotes: 'ملاحظات البيانات',
    techStack: 'التقنيات المستخدمة', contributors: 'المساهمون', links: 'روابط المشروع', supervisor: 'المشرف',
    repo: 'المستودع', demo: 'التجربة المباشرة', docs: 'التوثيق', modelCard: 'بطاقة النموذج', noLinks: 'لا توجد روابط مضافة.',
    image: 'صورة المشروع', imageUnavailable: 'معاينة الصورة غير متاحة.', diagramUnavailable: 'معاينة المخطط غير متاحة.',
    addTitle: 'توثيق مشروع جديد', editTitle: 'تعديل تفاصيل المشروع', addIntro: 'أضف المعلومات الأساسية الآن، ويمكنك استكمال البقية لاحقًا.',
    projectDetails: 'تفاصيل المشروع', teamStack: 'الفريق والتقنيات', projectImage: 'صورة المشروع', notesLinks: 'الملاحظات والروابط',
    category: 'التصنيف', summary: 'ملخص قصير', description: 'وصف كامل', version: 'الإصدار', status: 'الحالة',
    titleLabel: 'اسم المشروع', goalLabel: 'المشكلة أو الهدف', contributorsLabel: 'المساهمون', toolsLabel: 'الأدوات والتقنيات',
    diagramPath: 'مسار المخطط', imageUrl: 'رابط الصورة أو مسارها', uploadImage: 'رفع صورة جديدة',
    modelNotesLabel: 'ملاحظات النموذج', datasetNotesLabel: 'ملاحظات البيانات', repoUrl: 'رابط المستودع', demoUrl: 'رابط التجربة', docsUrl: 'رابط التوثيق', modelCardUrl: 'رابط بطاقة النموذج',
    required: 'حقول مطلوبة', cancel: 'إلغاء', save: 'حفظ التعديلات', copy: 'نسخ', copied: 'تم النسخ',
    loginTitle: 'تسجيل الدخول إلى مساحة الفريق', email: 'البريد الإلكتروني', password: 'كلمة المرور', login: 'دخول', projectAdded: 'تمت إضافة المشروع إلى مساحة الفريق.', projectSaved: 'تم حفظ تعديلات المشروع.', projectDeleted: 'تم حذف المشروع.',
    loginHint: 'ينشئ مدير مساحة العمل الحسابات.', loginError: 'تعذر تسجيل الدخول. تحقق من البريد وكلمة المرور.', permissionError: 'لا تملك صلاحية تنفيذ هذا الإجراء.', schemaMissing: 'إعداد قاعدة المشاريع غير مكتمل. اطلب من المدير تشغيل supabase/schema.sql.', requestError: 'تعذر إكمال الطلب. حاول مجددًا.',
    adminSettings: 'إعدادات مساحة العمل', logoUrl: 'رابط شعار النادي', clubName: 'اسم النادي', saveSettings: 'حفظ الإعدادات',
    memberRoles: 'صلاحيات الأعضاء', userId: 'معرّف المستخدم', role: 'الصلاحية', updateRole: 'تحديث الصلاحية', settingsSaved: 'تم حفظ الإعدادات.',
    roleSaved: 'تم تحديث صلاحية العضو.', adminOnly: 'يتطلب صلاحية مدير.',
    statuses: { 'Ready for Demo': 'جاهز للعرض', 'In Progress': 'قيد التنفيذ', Archived: 'مؤرشف' },
    empty: 'غير محدد', unassigned: 'غير مكلّف', input: 'مدخلات', model: 'نموذج', output: 'مخرجات', recently: 'مؤخرًا'
  }
}

export function translate(language, key) {
  const value = dictionaries[language]?.[key]
  return value ?? dictionaries.en[key] ?? key
}

export const translateStatus = (language, status) => dictionaries[language]?.statuses?.[status] ?? status
