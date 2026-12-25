import type { TPasswordChangeSource } from '@documenso/lib/jobs/definitions/emails/send-password-reset-success-email';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { Link, Section, Text } from '../components';
import { BbakEmailLayout } from '../template-components/bbak-email-layout';
import type { TemplateResetPasswordProps } from '../template-components/template-reset-password';
import { TemplateResetPassword } from '../template-components/template-reset-password';

export type ResetPasswordTemplateProps = Partial<TemplateResetPasswordProps> & {
  source?: TPasswordChangeSource;
};

export const ResetPasswordTemplate = ({
  userName = 'Lucas Smith',
  userEmail = 'user@example.com',
  assetBaseUrl = 'http://localhost:3002',
  source = 'RESET',
}: ResetPasswordTemplateProps) => {
  const { _ } = useLingui();

  const previewText = source === 'RESET' ? msg`Password Reset Successful` : msg`Your password was changed`;

  return (
    <BbakEmailLayout assetBaseUrl={assetBaseUrl} previewText={_(previewText)}>
      <Section>
        <TemplateResetPassword userName={userName} userEmail={userEmail} assetBaseUrl={assetBaseUrl} />
        <Text className="my-4 font-semibold text-base">
          <Trans>
            Hi, {userName}{' '}
            <Link className="font-normal text-muted-foreground" href={`mailto:${userEmail}`}>
              ({userEmail})
            </Link>
          </Trans>
        </Text>

        {source === 'RESET' ? (
          <>
            <Text className="mt-2 text-base text-muted-foreground">
              <Trans>We've changed your password as you asked. You can now sign in with your new password.</Trans>
            </Text>
            <Text className="mt-2 text-base text-muted-foreground">
              <Trans>
                Didn't request a password change? We are here to help you secure your account, just{' '}
                <Link className="font-normal text-primary" href="mailto:info@b-bak.de">
                  contact us
                </Link>
                .
              </Trans>
            </Text>
          </>
        ) : (
          <>
            <Text className="mt-2 text-base text-muted-foreground">
              <Trans>Your password was just changed from your account security settings.</Trans>
            </Text>
            <Text className="mt-2 text-base text-muted-foreground">
              <Trans>
                If this was you, no action is needed. If it wasn't, reset your password immediately and{' '}
                <Link className="font-normal text-primary" href="mailto:info@b-bak.de">
                  contact us
                </Link>
                .
              </Trans>
            </Text>
          </>
        )}
      </Section>
    </BbakEmailLayout>
  );
};

export default ResetPasswordTemplate;
