import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleMuiDoc03: StaticArticle = {
  id: 'static-mui-doc-03',
  slug: 'mui-docs-03-core-components-buttons-cards-tables',
  title: 'توثيق Material UI بالبلدي (الدرس 3): مكونات الواجهات الأساسية: الأزرار، البطاقات، الجداول، والشارات',
  excerpt: 'بناء وتخصيص المكونات الأساسية في MUI: أزرار Button بأنماطها وحالات التحميل، تشريح كروت Card الكاملة مع الصور، الجداول التفاعلية و DataGrid، وشارات Badges و Chips.',
  description: 'دليل عملي لاحتراف مكونات Material UI v6 الأساسية: Buttons و LoadingButton، تشريح الكروت Card، الجداول المعيارية وعرض البيانات، وشارات الإشعارات والشيبس بالعامية المصرية.',
  category: 'React',
  tags: ['MUI', 'Material UI', 'React', 'Buttons', 'Cards', 'Tables', 'DataGrid'],
  keywords: [
    'مكونات ماتريال يو آي',
    'MUI Button variants',
    'MUI Card anatomy',
    'MUI Table responsive',
    'MUI DataGrid',
    'MUI Chip badge',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/react-19-architecture.jpg',
  coverAlt: 'توثيق Material UI الدرس 3 مكونات الواجهات الأساسية الأزرار والكروت والجداول',
  isFeatured: true,
  tableOfContents: [
    { id: 'button-variations', title: 'أولاً: أزرار Button بأنماطها الثلاثة وحالات التحميل وأزرار الأيقونات', level: 2 },
    { id: 'card-architecture', title: 'ثانياً: تشريح البطاقات (Cards Anatomy): Header و Media و Actions', level: 2 },
    { id: 'table-components', title: 'ثالثاً: جداول البيانات المعيارية وتنسيق الخلايا والرؤوس', level: 2 },
    { id: 'datagrid-intro', title: 'رابعاً: مقدمة لجداول البيانات العملاقة (MUI DataGrid): فرز وتصفية الملايين', level: 2 },
    { id: 'badges-and-chips', title: 'خامساً: شارات التنبيه (Badges) ورقاقات البيانات التفاعلية (Chips)', level: 2 },
    { id: 'ui-composition-dashboard', title: 'سادساً: تجميع المكونات لبناء واجهة متجر وتفاصيل مستخدم', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص المكونات', level: 2 },
  ],
  faq: [
    {
      question: 'ما الفرق بين الأنماط الثلاثة للزرار في MUI: contained و outlined و text؟',
      answer: 'contained يعطي زراً ممتلئاً بلون قوي وظلال خفيفة للعمليات الأساسية (Primary Action)، outlined يعطي حواف ملونة فقط وخلفية شفافة للإجراءات الثانوية، و text يعطي زراً نصياً بدون خلفية أو حدود للخيارات الهامشية.',
    },
    {
      question: 'إزاي أعمل زرار يعرض مؤشر تحميل (Spinner) تلقائياً أثناء انتظار السيرفر في MUI؟',
      answer: 'استخدم مكون LoadingButton من مكتبة @mui/lab مع خاصية loading={isLoading}؛ وسيقوم المكون بتعطيل الزرار وإظهار دائرة التحميل المتحركة تلقائياً.',
    },
    {
      question: 'متى استخدم Table العادي ومتى استخدم DataGrid في مشاريع الشركات؟',
      answer: 'استخدم Table العادي للجداول الصغيرة البسيطة (أقل من 50 صفاً وثابتة)، واستخدم DataGrid للجداول الكبيرة التي تتطلب فرز الأعمدة بالنقر، والتصفية التلقائية، والتنقل بين الصفحات (Pagination)، وتحميل البيانات من الـ API.',
    },
  ],
  relatedSlugs: [
    'mui-docs-02-layout-grid-box-stack-container',
    'mui-docs-04-forms-inputs-select-validation',
    'bootstrap-docs-03-components-cards-buttons-tables',
  ],
  seo: {
    title: 'توثيق Material UI الدرس 3: الأزرار والكروت والجداول و DataGrid',
    description: 'تعلم تشريح مكونات MUI v6 الأساسية: Button بأنواعه، كروت Card الحديثة، الجداول المعيارية و DataGrid، وشارات Chips و Badges باحترافية.',
    keywords: ['MUI Button', 'MUI Card', 'MUI Table', 'MUI DataGrid', 'MUI Chips', 'Material UI React'],
  },
  content: `أهلاً بيك في **الدرس الثالث من توثيق Material UI بالبلدي**. 🧱

بعد ما فهمنا التثبيت وعناصر التخطيط والهيكل (Box و Stack و Grid v2)، النهاردة هنبني **قطع الليجو الأساسية** التي يراها ويلمسها المستخدم كل دقيقة: **الأزرار (Buttons)، البطاقات (Cards)، الجداول (Tables)، ورقاقات البيانات (Chips)**.

مكونات MUI تتميز بأنها مش مجرد مظهر جميل؛ بل تحتوي على منطق متكامل لمعالجة حالات التعطيل (Disabled)، التركيز بلوحة المفاتيح (Focus)، والتأثيرات الحركية (Ripple Effects) المدمجة.

---

## أولاً: أزرار Button بأنماطها الثلاثة وحالات التحميل وأزرار الأيقونات

الزرار في MUI يمتلك 3 أنماط رئيسية (\`variant\`):

\`\`\`tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import SendIcon from '@mui/icons-material/Send';
import DeleteIcon from '@mui/icons-material/Delete';

export function ButtonVariations() {
  return (
    <Stack direction="row" spacing={2}>
      {/* 1. النمط الممتلئ باللون والظل (للإجراء الأساسي) */}
      <Button variant="contained" color="primary" startIcon={<SendIcon />}>
        إرسال الطلب
      </Button>

      {/* 2. نمط الحدود الشفافة (للإجراء الثانوي) */}
      <Button variant="outlined" color="secondary">
        معاينة المسودة
      </Button>

      {/* 3. النمط النصي الخالص (للخيارات الهامشية أو الإلغاء) */}
      <Button variant="text" color="error" startIcon={<DeleteIcon />}>
        حذف نهائي
      </Button>
    </Stack>
  );
}
\`\`\`

### 1. مقاسات الأزرار:
\`size="small"\`، \`size="medium"\` (الافتراضي)، و \`size="large"\`.

### 2. أزرار الأيقونات المستقلة (IconButton):
\`\`\`tsx
import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';

<IconButton color="error" aria-label="إضافة للمفضلة">
  <FavoriteIcon />
</IconButton>
\`\`\`

---

## ثانياً: تشريح البطاقات (Cards Anatomy): Header و Media و Actions

الكارت في MUI يتكون من منظومة متكاملة تفصل أجزاء المحتوى هندسياً:
\`Card -> (CardHeader + CardMedia + CardContent + CardActions)\`

\`\`\`tsx
import React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MoreVertIcon from '@mui/icons-material/MoreVert';

export function ArticleCard() {
  return (
    <Card sx={{ maxWidth: 360, borderRadius: 3, boxShadow: 3 }}>
      {/* 1. رأس الكارت مع الأفاتار وزر القائمة */}
      <CardHeader
        avatar={<Avatar sx={{ bgcolor: 'primary.main' }}>خ</Avatar>}
        action={
          <IconButton aria-label="إعدادات">
            <MoreVertIcon />
          </IconButton>
        }
        title="توثيق Material UI v6"
        subheader="20 نوفمبر 2026"
      />

      {/* 2. صورة الكارت المعيارية */}
      <CardMedia
        component="img"
        height="180"
        image="/images/articles/react-19-architecture.jpg"
        alt="صورة المقال"
      />

      {/* 3. جسم الكارت والنصوص */}
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          دليل هندسي عملي يشرح تفاصيل مكتبة Material UI وكيفية بناء أنظمة التصميم الحديثة لشركات الـ Enterprise.
        </Typography>
      </CardContent>

      {/* 4. تذييل الكارت وأزرار الإجراء */}
      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        <Button size="small" variant="contained">
          قراءة المزيد
        </Button>
        <Button size="small" color="secondary">
          مشاركة
        </Button>
      </CardActions>
    </Card>
  );
}
\`\`\`

---

## ثالثاً: جداول البيانات المعيارية وتنسيق الخلايا والرؤوس

لعرض القوائم والبيانات المعتادة، توفر MUI مجموعة مكونات \`Table\` فائقة التناسق:

\`\`\`tsx
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const rows = [
  { id: 1, name: 'أحمد محمود', role: 'Frontend Architect', status: 'نشط' },
  { id: 2, name: 'سارة إبراهيم', role: 'Full-Stack Developer', status: 'نشط' },
  { id: 3, name: 'كريم حسن', role: 'UI/UX Designer', status: 'إجازة' },
];

export function UserListTable() {
  return (
    <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 2 }}>
      <Table sx={{ minWidth: 500 }} aria-label="جدول المستخدمين" dir="rtl">
        <TableHead sx={{ bgcolor: 'action.hover' }}>
          <TableRow>
            <TableCell align="right" sx={{ fontWeight: 'bold' }}>#</TableCell>
            <TableCell align="right" sx={{ fontWeight: 'bold' }}>اسم المهندس</TableCell>
            <TableCell align="right" sx={{ fontWeight: 'bold' }}>الدور الوظيفي</TableCell>
            <TableCell align="right" sx={{ fontWeight: 'bold' }}>الحالة</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
              <TableCell align="right">{row.id}</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>{row.name}</TableCell>
              <TableCell align="right">{row.role}</TableCell>
              <TableCell align="right">{row.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
\`\`\`

---

## رابعاً: مقدمة لجداول البيانات العملاقة (MUI DataGrid): فرز وتصفية الملايين

للأنظمة المعقدة التي تحتاج فرز الأعمدة بنقرة زرار، وبحثاً سريعاً وتصفية للبيانات، تقدم MUI حزمة **\`@mui/x-data-grid\`**:

\`\`\`bash
npm install @mui/x-data-grid
\`\`\`

\`\`\`tsx
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import Box from '@mui/material/Box';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'title', headerName: 'عنوان الدرس', width: 250 },
  { field: 'category', headerName: 'القسم', width: 130 },
  { field: 'views', headerName: 'المشاهدات', type: 'number', width: 120 },
];

const rows = [
  { id: 1, title: 'توثيق Tailwind v4', category: 'CSS', views: 14500 },
  { id: 2, title: 'توثيق React 19', category: 'React', views: 28900 },
  { id: 3, title: 'توثيق Material UI v6', category: 'React', views: 19400 },
];

export function AdvancedGrid() {
  return (
    <Box sx={{ height: 350, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 5 } },
        }}
        pageSizeOptions={[5, 10, 20]}
        checkboxSelection
      />
    </Box>
  );
}
\`\`\`

---

## خامساً: شارات التنبيه (Badges) ورقاقات البيانات التفاعلية (Chips)

### 1. الشارات الرقمية (Badge):
تُستخدم في أيقونة الجرس للإشعارات وسلال التسوق:

\`\`\`tsx
import Badge from '@mui/material/Badge';
import NotificationsIcon from '@mui/icons-material/Notifications';

<Badge badgeContent={4} color="error">
  <NotificationsIcon color="action" />
</Badge>
\`\`\`

### 2. رقاقات البيانات (Chips):
تُستخدم لتصنيف المقالات، والوسوم، وفلاتر البحث القابلة للحذف:

\`\`\`tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export function TagGroup() {
  const handleDelete = () => console.log('تم حذف الوسم');

  return (
    <Stack direction="row" spacing={1}>
      <Chip label="React 19" color="primary" />
      <Chip label="MUI v6" color="secondary" variant="outlined" />
      <Chip label="قابل للإزالة" color="error" onDelete={handleDelete} />
    </Stack>
  );
}
\`\`\`

---

## سادساً: تجميع المكونات لبناء واجهة متجر وتفاصيل مستخدم

تعال نجمع الأزرار، والـ Chips، والـ Badge داخل بطاقة منتج تفاعلية:

\`\`\`tsx
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Rating from '@mui/material/Rating';

export function ProductSummary() {
  return (
    <Card sx={{ p: 3, maxWidth: 380, borderRadius: 4, boxShadow: 2 }} dir="rtl">
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Chip label="الأكثر طلباً" color="warning" size="small" />
          <Typography variant="caption" color="text.secondary">كود: KH-904</Typography>
        </Stack>

        <Typography variant="h6" fontWeight="bold">
          حزمة دورات مهندس الواجهات المتكامل
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center">
          <Rating value={4.8} precision={0.1} readOnly size="small" />
          <Typography variant="body2" color="text.secondary">(142 تقييم)</Typography>
        </Stack>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', pt: 1 }}>
          <Typography variant="h5" fontWeight="black" color="primary.main">
            1,490 ج.م
          </Typography>
          <Typography variant="body2" sx={{ textDecoration: 'line-through', color: 'text.disabled' }}>
            2,200 ج.م
          </Typography>
        </Box>

        <Button variant="contained" size="large" fullWidth sx={{ borderRadius: 3, fontWeight: 'bold' }}>
          اشتراك فوري الآن
        </Button>
      </Stack>
    </Card>
  );
}
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص المكونات

- استخدم النمط \`variant="contained"\` للإجراءات الحاسمة، و \`variant="outlined"\` للثانوية.
- اعتمد على كروت \`Card\` بتقسيماتها المعمارية الأربعة لتنظيم أي كتلة بصرية.
- في الجداول البسيطة استخدم مكونات \`Table\`، وللجداول الضخمة اعتمد على \`DataGrid\`.
- استخدم \`Chip\` لتمثيل الحالات والفلاتر، و \`Badge\` لعرض أعداد الإشعارات في زوايا الأيقونات.

في **الدرس القادم (الدرس 4)**، هنتعمق في قلب التطبيقات التجارية: **النماذج وحقول الإدخال، القوائم المنسدلة، والتحقق الصارم مع React Hook Form و Zod.** 🚀
`,
};

export const articleMuiDoc04: StaticArticle = {
  id: 'static-mui-doc-04',
  slug: 'mui-docs-04-forms-inputs-select-validation',
  title: 'توثيق Material UI بالبلدي (الدرس 4): النماذج وحقول الإدخال والتحقق مع React Hook Form و Zod',
  excerpt: 'احتراف النماذج في MUI: حقول TextField بأنماطها الثلاثة، القوائم المنسدلة Select، الأيقونات بالـ InputAdornment، والدمج المعماري الكامل مع React Hook Form و Zod.',
  description: 'دليل عملي لاحتراف تصميم النماذج في Material UI v6: تشريح TextField و Select و Checkbox، وطريقة الربط القياسية مع مكتبة React Hook Form ومخطط التحقق Zod بالعامية المصرية.',
  category: 'React',
  tags: ['MUI', 'Material UI', 'React Hook Form', 'Zod', 'Forms', 'Validation'],
  keywords: [
    'نماذج ماتريال يو آي',
    'MUI TextField outlined filled',
    'MUI React Hook Form controller',
    'MUI Zod validation schema',
    'MUI Select MenuItem',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/react-19-architecture.jpg',
  coverAlt: 'توثيق Material UI الدرس 4 النماذج وحقول الإدخال والتحقق مع React Hook Form و Zod',
  isFeatured: true,
  tableOfContents: [
    { id: 'textfield-variants', title: 'أولاً: حقل الإدخال الشامل TextField وأنماطه الثلاثة (Outlined, Filled, Standard)', level: 2 },
    { id: 'input-adornments', title: 'ثانياً: الأيقونات والوحدات داخل الحقول عبر InputAdornment', level: 2 },
    { id: 'select-dropdowns', title: 'ثالثاً: القوائم المنسدلة (Select & MenuItem) و FormControl', level: 2 },
    { id: 'checks-radios-switches', title: 'رابعاً: مربعات الاختيار (Checkbox) والأزرار الشعاعية (Radio) والمفاتيح (Switch)', level: 2 },
    { id: 'react-hook-form-integration', title: 'خامساً: التكامل القياسي مع React Hook Form عبر مكون Controller', level: 2 },
    { id: 'zod-validation-schema', title: 'سادساً: التحقق الصارم من صحة البيانات باستخدام Zod Schema', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص النماذج المكتملة', level: 2 },
  ],
  faq: [
    {
      question: 'ليه بنستخدم مكون Controller من React Hook Form مع مكونات MUI بدلاً من register المباشر؟',
      answer: 'لأن مكونات MUI هي Controlled Components تمتلك حالة داخلية متطورة وتمرر الأحداث عبر onChange بشكل مخصص، ومكون Controller يتولى ربط قيمة الحقل ورسائل الخطأ والـ Ref بسلاسة تامة ودون إعادة رندر للصفحة بأكملها.',
    },
    {
      question: 'إزاي أظهر رسالة خطأ التحقق باللون الأحمر تحت حقل TextField في MUI؟',
      answer: 'مرر خاصية error={Boolean(errors.fieldName)} وخاصية helperText={errors.fieldName?.message}؛ ومحرك MUI سيقوم تلقائياً بتلوين حدود الحقل والليبل ورسالة المساعدة باللون الأحمر الدلالي للخطأ.',
    },
    {
      question: 'ما هو دور InputAdornment في حقول الإدخال؟',
      answer: 'يتيح وضع أيقونات أو نصوص بادئة (Start) أو لاحقة (End) داخل إطار الحقل نفسه، مثل وضع علامة $ أو الجنيه، أو أيقونة العين لإظهار وإخفاء كلمة المرور.',
    },
  ],
  relatedSlugs: [
    'mui-docs-03-core-components-buttons-cards-tables',
    'mui-docs-05-theming-create-theme-dark-mode',
    'react-docs-06-forms-controlled-uncontrolled',
  ],
  seo: {
    title: 'توثيق Material UI الدرس 4: النماذج والتحقق مع React Hook Form و Zod',
    description: 'تعلم بناء نماذج احترافية في React باستخدام MUI v6: إتقان TextField و Select، والربط المعماري مع React Hook Form ومخطط التحقق Zod.',
    keywords: ['MUI TextField', 'React Hook Form MUI', 'Zod validation', 'MUI Select', 'MUI Controller'],
  },
  content: `أهلاً بيك في **الدرس الرابع من توثيق Material UI بالبلدي**. ✍️

في كل نظام إدارة (CRM)، أو لوحة تحكم، أو تطبيق إلكتروني، **النماذج (Forms)** هي أهم جزء على الإطلاق. لو المستخدم واجه نموذجاً ثقيلاً أو تائهاً أو يفتقر للتحقق الذكي، التجربة كلها بتفشل.

MUI بتقدملك حقل **\`TextField\`** الخرافي، الذي يجمع في مكون واحد كلاً من: الـ Input، والـ Label، والـ Helper text، وحالات الـ Error، والـ Floating animation. واليوم هنربطه بأقوى ثنائي تحقق في عالم الـ React: **\`React Hook Form\`** و **\`Zod\`**.

---

## أولاً: حقل الإدخال الشامل TextField وأنماطه الثلاثة (Outlined, Filled, Standard)

الـ \`TextField\` يمتلك 3 أشكال جمالية:

\`\`\`tsx
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';

export function TextFieldVariants() {
  return (
    <Stack spacing={3} sx={{ maxWidth: 400 }}>
      {/* 1. Outlined (الافتراضي والأكثر استخداماً في لوحات التحكم) */}
      <TextField label="الاسم بالكامل" variant="outlined" />

      {/* 2. Filled (بخلفية رمادية خافتة ممتازة لنماذج الموبايل) */}
      <TextField label="البريد الإلكتروني" variant="filled" />

      {/* 3. Standard (بخط سفلي فقط بدون إطار خارجي) */}
      <TextField label="الموقع الإلكتروني" variant="standard" />
    </Stack>
  );
}
\`\`\`

---

## ثانياً: الأيقونات والوحدات داخل الحقول عبر InputAdornment

لو عايز تحط رمز العملة أو أيقونة قفل داخل الحقل:

\`\`\`tsx
import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import AccountCircle from '@mui/icons-material/AccountCircle';

export function AdornedInputs() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Stack spacing={2} sx={{ maxWidth: 400 }}>
      {/* أيقونة في بداية الحقل */}
      <TextField
        label="اسم المستخدم"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <AccountCircle />
            </InputAdornment>
          ),
        }}
      />

      {/* حقل كلمة مرور مع زر إظهار وإخفاء في النهاية */}
      <TextField
        label="كلمة المرور"
        type={showPassword ? 'text' : 'password'}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
    </Stack>
  );
}
\`\`\`

---

## ثالثاً: القوائم المنسدلة (Select & MenuItem) و FormControl

القائمة المنسدلة تحتاج تغليفها بـ \`FormControl\` لتنظيم الليبل:

\`\`\`tsx
import React, { useState } from 'react';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

export function TrackSelect() {
  const [track, setTrack] = useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setTrack(event.target.value);
  };

  return (
    <FormControl fullWidth sx={{ maxWidth: 400 }}>
      <InputLabel id="track-select-label">المسار البرمجي المفضل</InputLabel>
      <Select
        labelId="track-select-label"
        id="track-select"
        value={track}
        label="المسار البرمجي المفضل"
        onChange={handleChange}
      >
        <MenuItem value="frontend">تطوير الواجهات الأمامية (Frontend)</MenuItem>
        <MenuItem value="backend">تطوير الخوادم والـ Backend</MenuItem>
        <MenuItem value="fullstack">مهندس Full Stack شامل</MenuItem>
      </Select>
    </FormControl>
  );
}
\`\`\`

---

## رابعاً: مربعات الاختيار (Checkbox) والأزرار الشعاعية (Radio) والمفاتيح (Switch)

بنستخدم \`FormControlLabel\` لوضع النص بجانب المربع:

\`\`\`tsx
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Switch from '@mui/material/Switch';

<FormControlLabel
  control={<Checkbox defaultChecked color="primary" />}
  label="أوافق على الشروط والأحكام"
/>

<FormControlLabel
  control={<Switch color="success" />}
  label="تفعيل الوضع المظلم"
/>
\`\`\`

---

## خامساً: التكامل القياسي مع React Hook Form عبر مكون Controller

مكونات MUI هي **Controlled Components**. أفضل وأسرع طريقة للربط مع **React Hook Form** هي استخدام مكون **\`Controller\`**:

\`\`\`bash
npm install react-hook-form @hookform/resolvers zod
\`\`\`

---

## سادساً: التحقق الصارم من صحة البيانات باستخدام Zod Schema

تعال نبني نموذج تسجيل مهندس متكامل، محمي بـ Zod ومربوط بـ MUI:

\`\`\`tsx
import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';

// 1. تعريف مخطط التحقق بـ Zod
const registerSchema = z.object({
  fullName: z.string().min(3, 'الاسم يجب ألا يقل عن 3 أحرف'),
  email: z.string().email('صيغة البريد الإلكتروني غير صحيحة'),
  password: z.string().min(8, 'كلمة المرور يجب أن تكون 8 خانات على الأقل'),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    console.log('بيانات النموذج الصحيحة جاهزة للإرسال للسيرفر:', data);
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 450, mx: 'auto', borderRadius: 4, boxShadow: 3 }} dir="rtl">
      <Typography variant="h5" fontWeight="bold" textAlign="center" gutterBottom>
        إنشاء حساب مهندس جديد
      </Typography>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 2 }}>
        <Stack spacing={2.5}>
          
          {/* حقل الاسم بالكامل عبر Controller */}
          <Controller
            name="fullName"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="الاسم بالكامل"
                error={Boolean(errors.fullName)}
                helperText={errors.fullName?.message}
              />
            )}
          />

          {/* حقل البريد الإلكتروني */}
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                type="email"
                label="البريد الإلكتروني"
                error={Boolean(errors.email)}
                helperText={errors.email?.message}
              />
            )}
          />

          {/* حقل كلمة المرور */}
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                type="password"
                label="كلمة المرور"
                error={Boolean(errors.password)}
                helperText={errors.password?.message}
              />
            )}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isSubmitting}
            sx={{ py: 1.5, borderRadius: 3, fontWeight: 'bold' }}
          >
            {isSubmitting ? 'جاري التحقق...' : 'تأكيد التسجيل'}
          </Button>

        </Stack>
      </Box>
    </Paper>
  );
}
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص النماذج المكتملة

- استخدم \`TextField\` كأساس لكافة حقول النصوص، واختر \`variant="outlined"\` للوحات التحكم.
- استخدم \`InputAdornment\` لوضع الأيقونات والوحدات داخل الحقول بأناقة.
- في القوائم المنسدلة، استخدم \`FormControl\` مع \`InputLabel\` و \`Select\`.
- استخدم مكون \`Controller\` من \`react-hook-form\` لربط مدخلات MUI بدقة.
- اربط الـ Schema بمكتبة \`zod\` مع \`zodResolver\` لضمان كود تحقق نظيف و Type-safe 100%.

في **الدرس القادم (الدرس 5)**، هنتعلم: **تخصيص الثيم بـ \`createTheme\`، استبدال التنسيقات الافتراضية عبر Component Overrides، وتفعيل الوضع الليلي (Dark Mode) السلس.** 🚀
`,
};
