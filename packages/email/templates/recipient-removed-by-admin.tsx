import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';

import { BbakEmailLayout } from '../template-components/bbak-email-layout';
import {
  TemplateRecipientRemovedByAdmin,
  type TemplateRecipientRemovedByAdminProps,
} from '../template-components/template-recipient-removed-by-admin';

export type RecipientRemovedByAdminEmailTemplateProps = Partial<TemplateRecipientRemovedByAdminProps>;

export const RecipientRemovedByAdminEmailTemplate = ({
  audience = 'recipient',
  documentName = 'Open Source Pledge.pdf',
  recipientName = 'Lucas Smith',
  recipientEmail = 'lucas@example.com',
  assetBaseUrl = 'http://localhost:3002',
}: RecipientRemovedByAdminEmailTemplateProps) => {
  const { _ } = useLingui();

  const previewText =
    audience === 'recipient'
      ? msg`You have been removed from the document "${documentName}" by an administrator.`
      : msg`${recipientName} has been removed from the document "${documentName}" by an administrator.`;

  return (
    <BbakEmailLayout assetBaseUrl={assetBaseUrl} previewText={_(previewText)}>
      <TemplateRecipientRemovedByAdmin
        audience={audience}
        documentName={documentName}
        recipientName={recipientName}
        recipientEmail={recipientEmail}
        assetBaseUrl={assetBaseUrl}
      />
    </BbakEmailLayout>
  );
};

export default RecipientRemovedByAdminEmailTemplate;
