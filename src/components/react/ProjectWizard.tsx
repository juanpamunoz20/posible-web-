'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { services } from '../../lib/data';

const schema = z.object({
  name: z.string().min(2, 'Cuéntame tu nombre'),
  email: z.string().email('Email inválido'),
  company: z.string().optional(),
  phone: z.string().optional(),
  service: z.string().min(1, 'Elige un servicio'),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(10, 'Describe un poco el proyecto (mín. 10 caracteres)'),
});

type FormData = z.infer<typeof schema>;

const steps = ['Datos', 'Proyecto', 'Alcance', 'Mensaje', 'Envío'] as const;

export default function ProjectWizard() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema), mode: 'onTouched' });

  const next = async () => {
    const fieldsByStep: (keyof FormData)[][] = [
      ['name', 'email'],
      ['service'],
      ['budget', 'timeline'],
      ['message'],
      [],
    ];
    const valid = await trigger(fieldsByStep[step]);
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 900));
    console.log('Project request', { ...data, files });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[var(--radius-card)] border border-green/30 bg-green/5 p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green text-paper">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold">¡Recibido!</h3>
        <p className="mt-2 text-ink/70">Gracias {watch('name')}. Te respondo en menos de 48 horas.</p>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-ink/10 bg-paper p-6 shadow-soft sm:p-8">
      <ol className="mb-8 flex items-center gap-2">
        {steps.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs ${
                i <= step ? 'bg-green text-paper' : 'border border-ink/20 text-ink/50'
              }`}
            >
              {i + 1}
            </span>
            <span className={`hidden text-xs ${i <= step ? 'text-green' : 'text-ink/40'} sm:inline`}>{label}</span>
            {i < steps.length - 1 && <span className={`h-px flex-1 ${i < step ? 'bg-green' : 'bg-ink/10'}`} />}
          </li>
        ))}
      </ol>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {step === 0 && (
          <div className="space-y-4">
            <Field label="Nombre *" error={errors.name?.message}>
              <input {...register('name')} className={inputCls} placeholder="Tu nombre" />
            </Field>
            <Field label="Email *" error={errors.email?.message}>
              <input {...register('email')} className={inputCls} placeholder="tu@email.com" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Empresa">
                <input {...register('company')} className={inputCls} placeholder="Opcional" />
              </Field>
              <Field label="Teléfono">
                <input {...register('phone')} className={inputCls} placeholder="Opcional" />
              </Field>
            </div>
          </div>
        )}

        {step === 1 && (
          <Field label="¿Qué servicio necesitas? *" error={errors.service?.message}>
            <div className="grid gap-2 sm:grid-cols-2">
              {services.map((s) => (
                <label
                  key={s.slug}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                    watch('service') === s.title ? 'border-green bg-green/5' : 'border-ink/15 hover:border-ink/30'
                  }`}
                >
                  <input type="radio" value={s.title} {...register('service')} className="accent-green" />
                  {s.title}
                </label>
              ))}
            </div>
          </Field>
        )}

        {step === 2 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Presupuesto aproximado">
              <select {...register('budget')} className={inputCls}>
                <option value="">Selecciona…</option>
                <option>$1M – $3M COP</option>
                <option>$3M – $8M COP</option>
                <option>$8M – $20M COP</option>
                <option>Más de $20M COP</option>
              </select>
            </Field>
            <Field label="Tiempo deseado">
              <select {...register('timeline')} className={inputCls}>
                <option value="">Selecciona…</option>
                <option>Urgente (&lt; 2 sem)</option>
                <option>1 – 2 meses</option>
                <option>3 – 6 meses</option>
                <option>Flexible</option>
              </select>
            </Field>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-ink/70">Referencias (opcional)</label>
              <input
                type="file"
                multiple
                onChange={(e) => setFiles(Array.from(e.target.files ?? []).map((f) => f.name))}
                className="w-full text-sm text-ink/60 file:mr-3 file:rounded-full file:border-0 file:bg-green file:px-4 file:py-2 file:text-paper"
              />
              {files.length > 0 && (
                <ul className="mt-2 space-y-1 text-xs text-ink/50">
                  {files.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <Field label="Cuéntame del proyecto *" error={errors.message?.message}>
            <textarea {...register('message')} rows={6} className={inputCls} placeholder="Objetivo, público, restricciones…" />
          </Field>
        )}

        {step === 4 && (
          <div className="space-y-2 rounded-xl bg-ink/[0.03] p-5 text-sm">
            <p className="font-mono text-xs uppercase tracking-widest text-oxide">Resumen</p>
            <Review label="Nombre" value={watch('name')} />
            <Review label="Email" value={watch('email')} />
            <Review label="Servicio" value={watch('service')} />
            <Review label="Presupuesto" value={watch('budget')} />
            <Review label="Tiempo" value={watch('timeline')} />
            <Review label="Mensaje" value={watch('message')} />
            {files.length > 0 && <Review label="Archivos" value={`${files.length} adjunto(s)`} />}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          {step > 0 ? (
            <button type="button" onClick={back} className="rounded-full border border-ink/20 px-5 py-2.5 text-sm font-medium hover:border-green hover:text-green">
              Atrás
            </button>
          ) : (
            <span />
          )}
          {step < steps.length - 1 ? (
            <button type="button" onClick={next} className="btn-shine rounded-full bg-green px-6 py-2.5 text-sm font-medium text-paper transition-transform hover:scale-[1.03]">
              Continuar
            </button>
          ) : (
            <button type="submit" disabled={isSubmitting} className="btn-shine rounded-full bg-green px-6 py-2.5 text-sm font-medium text-paper transition-transform hover:scale-[1.03] disabled:opacity-60">
              {isSubmitting ? 'Enviando…' : 'Enviar solicitud'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

const inputCls =
  'w-full rounded-xl border border-ink/15 bg-paper px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-green';

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink/70">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-oxide">{error}</p>}
    </div>
  );
}

function Review({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex gap-3">
      <span className="w-24 shrink-0 text-ink/40">{label}</span>
      <span className="text-ink/80">{value || '—'}</span>
    </div>
  );
}
