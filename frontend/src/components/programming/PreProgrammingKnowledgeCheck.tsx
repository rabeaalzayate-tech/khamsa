'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';

const questions = [
  {
    prompt: 'قبل اختيار لغة البرمجة، ما أفضل بداية لمسألة جديدة؟',
    options: [
      'كتابة الكود فورًا ثم فهم المطلوب لاحقًا',
      'تحديد المطلوب والمدخلات والناتج المتوقع',
      'اختيار أصعب لغة لتعلم التفكير',
    ],
    answer: 1,
    explanation: 'تحديد المطلوب والمدخلات والناتج يجعل المشكلة واضحة قبل تصميم الحل.',
  },
  {
    prompt: 'أي اختيار يعبّر عن تفكيك المشكلة؟',
    options: [
      'تقسيم حجز رحلة إلى اختيار موعد ودفع وإرسال تأكيد',
      'حذف المعلومات التي نحتاجها',
      'كتابة كل الخطوات في جملة عامة واحدة',
    ],
    answer: 0,
    explanation: 'التفكيك يقسم المهمة الكبيرة إلى مهام أصغر يمكن فهمها واختبارها.',
  },
  {
    prompt: 'ما الفرق الأدق بين الخوارزمية والبرنامج؟',
    options: [
      'الخوارزمية هي خطوات الحل، والبرنامج يكتبها بلغة قابلة للتنفيذ',
      'هما الشيء نفسه دائمًا',
      'البرنامج يشرح المشكلة والخوارزمية هي اسم الكمبيوتر',
    ],
    answer: 0,
    explanation: 'يمكن وصف الخوارزمية قبل اختيار لغة؛ البرنامج تطبيق محدد لها.',
  },
  {
    prompt: 'متى يكون شبه الكود مفيدًا؟',
    options: [
      'عندما نحتاج الالتزام بقواعد لغة بعينها حرفيًا',
      'عندما نريد شرح منطق الحل بكلمات مرتبة قبل كتابة اللغة',
      'عندما نريد أن ينفذ الكمبيوتر الحل دون تحويله لبرنامج',
    ],
    answer: 1,
    explanation: 'شبه الكود يوضح المنطق، لكنه ليس برنامجًا ينفذه الكمبيوتر مباشرة.',
  },
  {
    prompt: 'شرط الخصم هو «المشتريات 500 جنيه أو أكثر». أي حالة تكشف خطأ استخدام > 500 بدلًا من >= 500؟',
    options: ['400 جنيه', '500 جنيه بالضبط', '700 جنيه'],
    answer: 1,
    explanation: 'اختبار الحد نفسه يكشف الفرق بين أكبر من وأكبر من أو يساوي.',
  },
];

export function PreProgrammingKnowledgeCheck() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (Object.keys(answers).length !== questions.length) return;
    setSubmitted(true);
  };

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section className="space-y-5 rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8" aria-labelledby="pre-programming-check-title">
      <div className="space-y-2">
        <p className="text-xs font-bold text-primary">اختبر فهمك</p>
        <h2 id="pre-programming-check-title" className="text-2xl font-black text-foreground">تقييم ختامي: هل أصبحت جاهزًا لأول برنامج؟</h2>
        <p className="text-sm leading-relaxed text-foreground-secondary">جاوب عن الأسئلة بعد قراءة الدروس الأربعة. التقييم للتدريب الذاتي ولا يحفظ إجاباتك أو تقدمك.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {questions.map((question, questionIndex) => (
          <fieldset key={question.prompt} className="space-y-3 rounded-2xl border border-border/80 bg-surface/60 p-4">
            <legend className="px-1 text-sm font-black leading-relaxed text-foreground">
              {questionIndex + 1}. {question.prompt}
            </legend>
            <div className="space-y-2">
              {question.options.map((option, optionIndex) => {
                const isCorrect = submitted && optionIndex === question.answer;
                const isWrongSelection = submitted && answers[questionIndex] === optionIndex && optionIndex !== question.answer;

                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-relaxed transition-colors ${
                      isCorrect
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-foreground'
                        : isWrongSelection
                          ? 'border-red-500/50 bg-red-500/10 text-foreground'
                          : 'border-border bg-card text-foreground-secondary hover:border-primary/40'
                    } ${submitted ? 'cursor-default' : ''}`}
                  >
                    <input
                      type="radio"
                      name={`pre-programming-question-${questionIndex}`}
                      value={optionIndex}
                      checked={answers[questionIndex] === optionIndex}
                      onChange={() => setAnswers(current => ({ ...current, [questionIndex]: optionIndex }))}
                      disabled={submitted}
                      required
                      className="mt-1 accent-primary"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
            {submitted && (
              <p className="text-xs leading-relaxed text-foreground-secondary">
                <span className="font-bold text-foreground">توضيح:</span> {question.explanation}
              </p>
            )}
          </fieldset>
        ))}

        {!submitted ? (
          <button
            type="submit"
            disabled={Object.keys(answers).length !== questions.length}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-black text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            اعرض النتيجة <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <div className="space-y-4 rounded-2xl border border-primary/25 bg-primary/5 p-4" role="status" aria-live="polite">
            <p className="font-black text-foreground">نتيجتك: {score} من {questions.length}</p>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              {score >= 4
                ? 'ممتاز. لديك أساس يسمح لك ببدء لغة واحدة والتدرب على مسائل صغيرة، مع الرجوع للدروس عند الحاجة.'
                : 'راجع الأسئلة التي لم تصبها، ثم أعد قراءة الدرس المرتبط بها. لا تحتاج لإتقان كل شيء قبل أول تجربة عملية.'}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/articles/learn-programming-from-scratch" className="text-sm font-bold text-primary hover:underline">
                اختر مسار تعلمك التالي
              </Link>
              <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground-secondary hover:text-foreground">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> أعد التقييم
              </button>
            </div>
          </div>
        )}
      </form>
    </section>
  );
}
