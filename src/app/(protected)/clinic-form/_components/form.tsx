'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import { isRedirectError } from 'next/dist/client/components/redirect-error'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

import { createClinic } from '@/actions/create-clinic'
import { Button } from '@/components/ui/button'
import { DialogFooter } from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

const clinicFormSchema = z.object({
  name: z.string().trim().min(1, { message: 'Nome é obrigatório' }),
})

type ClinicFormSchema = z.infer<typeof clinicFormSchema>

const ClinicForm = () => {
  const form = useForm<ClinicFormSchema>({
    resolver: zodResolver(clinicFormSchema),
    defaultValues: {
      name: '',
    },
  })

  async function onSubmit({ name }: ClinicFormSchema) {
    try {
      await createClinic(name)
    } catch (error) {
      if (isRedirectError(error)) return

      console.log(error)
      toast.error('Erro ao criar clínica!')
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <DialogFooter>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && (
                <Loader2 className="size-4 animate-spin" />
              )}{' '}
              Criar clínica
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </>
  )
}

export default ClinicForm
