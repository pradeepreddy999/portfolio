import { contactSchema } from '@portfolio/content/contact'
import { resume } from '@portfolio/content/resume-data'
import { useState } from 'react'
import type { TextInputProps } from 'react-native'
import { StyleSheet, TextInput, View } from 'react-native'
import { Button, Screen, Txt } from '@/components/ui'
import { openEmail } from '@/lib/links'
import { useTheme } from '@/lib/theme'

const empty = { firstName: '', lastName: '', email: '', message: '' }

export default function ContactScreen() {
  const [form, setForm] = useState(empty)
  const [error, setError] = useState<string>()

  const set = (field: keyof typeof empty) => (value: string) =>
    setForm((current) => ({ ...current, [field]: value }))

  async function submit() {
    const parsed = contactSchema.safeParse({
      ...form,
      email: form.email.trim(),
    })
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please check the form.')
      return
    }
    setError(undefined)
    const { firstName, lastName, email, message } = parsed.data
    const name = [firstName, lastName].filter(Boolean).join(' ')
    await openEmail({
      to: resume.email,
      subject: `Portfolio message from ${name}`,
      body: `${message}\n\n${name}\n${email}`,
    })
  }

  return (
    <Screen>
      <Txt muted>
        This opens your email app with the message filled in, ready to send to{' '}
        {resume.email}.
      </Txt>
      <Field
        label="First name"
        value={form.firstName}
        onChangeText={set('firstName')}
        autoComplete="given-name"
      />
      <Field
        label="Last name (optional)"
        value={form.lastName}
        onChangeText={set('lastName')}
        autoComplete="family-name"
      />
      <Field
        label="Email"
        value={form.email}
        onChangeText={set('email')}
        autoComplete="email"
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Field
        label="Message"
        value={form.message}
        onChangeText={set('message')}
        multiline
        style={styles.message}
      />
      {error && (
        <Txt accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Txt>
      )}
      <Button label="Continue in email" onPress={() => void submit()} />
    </Screen>
  )
}

function Field({ label, style, ...props }: TextInputProps & { label: string }) {
  const { colors } = useTheme()
  return (
    <View style={styles.field}>
      <Txt variant="small">{label}</Txt>
      <TextInput
        accessibilityLabel={label}
        style={[
          styles.input,
          { color: colors.foreground, borderColor: colors.border },
          style,
        ]}
        {...props}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  input: {
    minHeight: 46,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderRadius: 10,
  },
  message: { minHeight: 130, textAlignVertical: 'top' },
  error: { color: '#dc2626' },
})
