import { SUPPORT_EMAIL } from '@documenso/lib/constants/app';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { Section, Text } from '../components';
import { BbakEmailLayout } from '../template-components/bbak-email-layout';

export type OrganisationLimitsUpdatedEmailProps = {
  assetBaseUrl: string;
  organisationName: string;
};

export const OrganisationLimitsUpdatedEmailTemplate = ({
  assetBaseUrl = 'http://localhost:3002',
  organisationName = 'Organisation Name',
}: OrganisationLimitsUpdatedEmailProps) => {
  const { _ } = useLingui();

  return (
    <BbakEmailLayout assetBaseUrl={assetBaseUrl} previewText={_(ORGANISATION_LIMITS_UPDATED_SUBJECT)}>
      <Section className="p-2 text-muted-foreground">
        <Text className="text-center font-medium text-foreground text-lg">
          {_(ORGANISATION_LIMITS_UPDATED_SUBJECT)}
        </Text>

        <div className="mx-auto my-2 w-fit rounded-lg bg-muted px-4 py-2 font-medium text-base text-muted-foreground">
          {organisationName}
        </div>

        <Text className="text-center text-base">
          <Trans>We've updated the usage limits for your organisation.</Trans>
        </Text>

        <Text className="text-center text-base">
          <Trans>
            If you recently received an email regarding your usage limits, this change was made in response to that.
          </Trans>
        </Text>

        <Text className="text-center text-base">
          <Trans>If you have any questions, please contact support at {SUPPORT_EMAIL}.</Trans>
        </Text>
      </Section>
    </BbakEmailLayout>
  );
};

export const ORGANISATION_LIMITS_UPDATED_SUBJECT = msg`Your organisation limits have been updated`;

export default OrganisationLimitsUpdatedEmailTemplate;
