import { useTranslation } from 'react-i18next'
import { legal } from '@/data/legal'

export function LegalContent() {
  const { t } = useTranslation()
  return (
    <>
      <p className="legal-lead">{t('legal.lastUpdated', { date: legal.lastUpdated })}</p>

      <section className="legal-section">
        <h2>{t('legal.editor.title')}</h2>
        <dl className="legal-dl">
          <dt>{t('legal.editor.name')}</dt>
          <dd>{legal.editor.name}</dd>
          <dt>{t('legal.editor.status')}</dt>
          <dd>{t('legal.editor.status_body')}</dd>
          <dt>{t('legal.editor.email')}</dt>
          <dd>
            <a href={`mailto:${legal.editor.email}`}>{legal.editor.email}</a>
          </dd>
        </dl>
        <p className="legal-note">{t('legal.editor.address_note')}</p>
      </section>

      <section className="legal-section">
        <h2>{t('legal.director.title')}</h2>
        <p>{t('legal.director.body', { name: legal.director })}</p>
      </section>

      <section className="legal-section">
        <h2>{t('legal.host.title')}</h2>
        <dl className="legal-dl">
          <dt>{t('legal.host.name')}</dt>
          <dd>{legal.host.name}</dd>
          <dt>{t('legal.host.address')}</dt>
          <dd>{legal.host.address}</dd>
          <dt>{t('legal.host.website')}</dt>
          <dd>
            <a href={legal.host.website} target="_blank" rel="noopener noreferrer">
              {legal.host.website}
            </a>
          </dd>
          <dt>{t('legal.host.privacy_contact')}</dt>
          <dd>
            <a href={`mailto:${legal.host.privacyEmail}`}>{legal.host.privacyEmail}</a>
          </dd>
        </dl>
      </section>

      <section className="legal-section">
        <h2>{t('legal.ip.title')}</h2>
        <p>
          {t('legal.ip.body')}{' '}
          <a href={legal.repository} target="_blank" rel="noopener noreferrer">
            {legal.repository}
          </a>
          .
        </p>
      </section>

      <section className="legal-section">
        <h2>{t('legal.law.title')}</h2>
        <p>{t('legal.law.body')}</p>
      </section>
    </>
  )
}
