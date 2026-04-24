'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { COLORS, Color } from '@/types';
import { NoteFormValues, noteSchema } from '@/app/defenitions';
import { Field, FieldGroup, FieldSet } from './ui/field';

// const noteSchema = z.object({
//   title: z.string().min(1, 'Title is required').max(100),
// //   content: z.string().optional(),
//   content: z.string().toJSONSchema(),
//   color: z.enum(COLORS /*as  [Color, ...Color[]] */),
//   position: z.number(),
// });

// export type NoteFormValues = z.infer<typeof noteSchema>;

interface NoteFormProps {
  defaultValues?: Partial<NoteFormValues>;
  onSubmit: (data: NoteFormValues) => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export function NoteForm({ defaultValues, onSubmit, isSubmitting, submitLabel = 'Save' }: NoteFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NoteFormValues>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: '',
      content: '',
      color: 'yellow',
      // position: 0,
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex justify-center items-center w-full space-x-2 space-y-2">
      <FieldSet className="w-full max-w-xs">
        <FieldGroup >
          <Field>
            <Label htmlFor="title" className='my-2'>Title *</Label>
            <Input id="title" {...register('title')} />
            {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
          </Field>

          <Field>
            <Label htmlFor="position" className='my-2'>Position *</Label>
            <Input id="position" type='number' defaultValue={0} min={0} {...register('position')} />
            {errors.position && <p className="text-sm text-red-500">{errors.position.message}</p>}
          </Field>

          <Field>
            <Label htmlFor="content" className='my-2'>Content</Label>
            <Textarea id="content" {...register('content')} rows={6} />
          </Field>

          <Field>
            <Label htmlFor="color" className='my-2'>Color</Label>
            <select id="color" {...register('color')} className="w-full p-2 border rounded">
              {COLORS.map((c) => (
                <option key={c} value={c} className={`bg-${c}-100`}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <Button type="submit" disabled={isSubmitting} className="cursor-pointer w-full">
            {isSubmitting ? 'Saving...' : submitLabel}
          </Button>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}