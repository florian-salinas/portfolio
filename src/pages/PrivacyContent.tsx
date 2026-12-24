import { useTranslation } from 'react-i18next'
import { legal } from '@/data/legal'

export function PrivacyContent() {
  const { t } = useTranslation()
  return (
    <>
      <p className="legal-lead">{t('privacy.lastUpdated', { date: legal.lastUpdated })}</p>
      <p className="legal-intro">{t('privacy.intro')}</p>

      <section className="legal-section">
        <h2>{t('privacy.controller.title')}</h2>
        <p>{t('privacy.controller.body', { email: legal.editor.email })}</p>
      </section>

      <section className="legal-section">
        <h2>{t('privacy.data.title')}</h2>
        <p>{t('privacy.data.intro')}</p>
        <ul className="legal-list">
          <li>{t('privacy.data.email')}</li>
          <li>{t('privacy.data.theme')}</li>
          <li>{t('privacy.data.language')}</li>
          <li>{t('privacy.data.logs')}</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>{t('privacy.legalBasis.title')}</h2>
        <p>{t('privacy.legalBasis.body')}</p>
      </section>

      <section className="legal-section">
        <h2>{t('privacy.retention.title')}</h2>
        <p>{t('privacy.retention.body')}</p>
      </section>

      <section className="legal-section">
        <h2>{t('privacy.recipients.title')}</h2>
        <p>{t('privacy.recipients.body')}</p>
      </section>

      <section className="legal-section">
        <h2>{t('privacy.transfers.title')}</h2>
        <p>{t('privacy.transfers.body')}</p>
      </section>

      <section className="legal-section">
        <h2>{t('privacy.rights.title')}</h2>
        <p>{t('privacy.rights.body', { email: legal.editor.email })}</p>
      </section>

      <section className="legal-section">
        <h2>{t('privacy.cnil.title')}</h2>
        <p>{t('privacy.cnil.body')}</p>
      </section>

      <section className="legal-section">
        <h2>{t('privacy.cookies.title')}</h2>
        <p>{t('privacy.cookies.body')}</p>
      </section>

      <section className="legal-section">
        <h2>{t('privacy.thirdparties.title')}</h2>
        <p>{t('privacy.thirdparties.body')}</p>
      </section>
    </>
  )
}
