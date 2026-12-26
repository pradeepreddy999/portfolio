import { Button, Card, Chips, Screen, Section, Txt } from '@/components/ui'
import { openWebPage, siteAsset } from '@/lib/links'
import { shareResumePdf } from '@/lib/resume-pdf'
import { useTheme } from '@/lib/theme'
import type { Certification } from '@portfolio/content/certifications'
import { certifications } from '@portfolio/content/certifications'
import { resume } from '@portfolio/content/resume-data'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { useState } from 'react'
import { Alert, StyleSheet, View } from 'react-native'

export default function HomeScreen() {
  return (
    <Screen tab>
      <View style={styles.hero}>
        <Txt variant="title">{resume.name}</Txt>
        <Txt variant="label" muted>
          {resume.title}
        </Txt>
        <Txt muted>{resume.summary}</Txt>
      </View>
      <View style={styles.actions}>
        <View style={styles.action}>
          <Button label="Contact me" onPress={() => router.push('/contact')} />
        </View>
        <View style={styles.action}>
          <ResumeButton />
        </View>
      </View>

      <Section title="Experience">
        {resume.experience.map((job) => (
          <Card key={`${job.title}-${job.dates}`}>
            <Txt variant="label">{job.title}</Txt>
            <Txt variant="small" muted>
              {job.company} · {job.dates}
            </Txt>
            {job.bullets.map((bullet) => (
              <View key={bullet} style={styles.bullet}>
                <Txt muted>•</Txt>
                <Txt style={styles.bulletText}>{bullet}</Txt>
              </View>
            ))}
          </Card>
        ))}
      </Section>

      <Section title="Skills">
        {resume.skills.map((group) => (
          <View key={group.label} style={styles.skills}>
            <Txt variant="small" muted>
              {group.label}
            </Txt>
            <Chips items={group.items} />
          </View>
        ))}
      </Section>

      <Section title="Certifications">
        {certifications.map((cert) => (
          <CertificationCard key={cert.title} cert={cert} />
        ))}
      </Section>
    </Screen>
  )
}

function ResumeButton() {
  const [busy, setBusy] = useState(false)

  async function share() {
    setBusy(true)
    try {
      await shareResumePdf()
    } catch (error) {
      console.warn('Résumé export failed', error)
      Alert.alert("Couldn't create the résumé", 'Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return <Button outline label="Résumé PDF" busy={busy} onPress={share} />
}

function CertificationCard({ cert }: { cert: Certification }) {
  const { colors } = useTheme()
  const url = cert.credentialUrl ?? (cert.file && siteAsset(cert.file))
  return (
    <Card onPress={url ? () => void openWebPage(url) : undefined}>
      {cert.thumbnail && (
        <Image
          source={siteAsset(cert.thumbnail)}
          contentFit="cover"
          contentPosition="top"
          accessibilityLabel={`${cert.title} certificate`}
          style={[styles.thumbnail, { backgroundColor: colors.muted }]}
        />
      )}
      <Txt variant="label">{cert.title}</Txt>
      <Txt variant="small" muted>
        {cert.issuer} · {cert.issued}
      </Txt>
      {cert.skills && <Chips items={cert.skills} />}
    </Card>
  )
}

const styles = StyleSheet.create({
  hero: { gap: 8 },
  actions: { flexDirection: 'row', gap: 10 },
  action: { flex: 1 },
  bullet: { flexDirection: 'row', gap: 8 },
  bulletText: { flex: 1 },
  skills: { gap: 6 },
  thumbnail: { width: '100%', aspectRatio: 16 / 9, borderRadius: 8 },
})
