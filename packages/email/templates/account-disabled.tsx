import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';

import { BbakEmailLayout } from '../template-components/bbak-email-layout';
import type { TemplateAccountDisabledProps } from '../template-components/template-account-disabled';
import { TemplateAccountDisabled } from '../template-components/template-account-disabled';

export type AccountDisabledEmailTemplateProps = Partial<TemplateAccountDisabledProps>;

export const AccountDisabledEmailTemplate = ({
  assetBaseUrl = 'http://localhost:3002',
  supportEmail = 'info@b-bak.de',
}: AccountDisabledEmailTemplateProps) => {
  const { _ } = useLingui();

  const previewText = msg`Your B-BAK account has been disabled`;

  return (
    <BbakEmailLayout assetBaseUrl={assetBaseUrl} previewText={_(previewText)}>
      <TemplateAccountDisabled assetBaseUrl={assetBaseUrl} supportEmail={supportEmail} />
    </BbakEmailLayout>
  );
};

export default AccountDisabledEmailTemplate;
