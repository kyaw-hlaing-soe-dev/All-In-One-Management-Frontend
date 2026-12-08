import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button } from '@/shared/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card'
import { Input } from '@/shared/components/ui/input'
import { isApiError } from '@/shared/api/api-error'
import { useRegister } from '../hooks/use-session'
import { registerSchema, type RegisterFormValues } from '../schemas/auth.schema'

export function RegisterPage() {
  const { t } = useTranslation('auth')
  const registerMutation = useRegister()

  useEffect(() => {
    document.title = `${t('createAccount')} · All in One`
  }, [t])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
  })

  return (
    <Card className="w-full max-w-md rounded-ds-xl">
      <CardHeader>
        <CardTitle className="text-xl">{t('registerTitle')}</CardTitle>
        <CardDescription>{t('registerSubtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit((values) => registerMutation.mutate(values))}
          className="space-y-4"
          noValidate
        >
          <div className="space-y-1.5">
            <label
              htmlFor="register-name"
              className="block text-sm font-medium text-[var(--color-label)]"
            >
              {t('name')}
            </label>
            <Input
              id="register-name"
              type="text"
              autoComplete="name"
              {...register('name')}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? (
              <p className="text-xs text-[var(--color-danger)]">{errors.name.message}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="register-email"
              className="block text-sm font-medium text-[var(--color-label)]"
            >
              {t('email')}
            </label>
            <Input
              id="register-email"
              type="email"
              autoComplete="email"
              {...register('email')}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? (
              <p className="text-xs text-[var(--color-danger)]">{errors.email.message}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="register-password"
              className="block text-sm font-medium text-[var(--color-label)]"
            >
              {t('password')}
            </label>
            <Input
              id="register-password"
              type="password"
              autoComplete="new-password"
              {...register('password')}
              aria-invalid={Boolean(errors.password)}
            />
            {errors.password ? (
              <p className="text-xs text-[var(--color-danger)]">{errors.password.message}</p>
            ) : null}
          </div>

          {registerMutation.isError ? (
            <p role="alert" className="text-sm text-[var(--color-danger)]">
              {isApiError(registerMutation.error)
                ? registerMutation.error.message
                : 'Unable to create account. Please try again.'}
            </p>
          ) : null}

          <Button type="submit" className="w-full" disabled={registerMutation.isPending}>
            {t('createAccount')}
          </Button>

          <div className="flex items-center justify-between pt-2 text-xs text-[var(--color-muted-text)]">
            <Link to="/login" className="text-[var(--color-brand)] hover:underline">
              {t('signIn')}
            </Link>
            <Link to="/app/demo/dashboard" className="text-[var(--color-brand)] hover:underline">
              {t('previewDemo')}
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
