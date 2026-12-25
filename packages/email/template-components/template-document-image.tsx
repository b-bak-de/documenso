import { Column, Img, Row, Section } from '../components';
import { BBAK_EMAIL_ASSET_BASE_URL, getEmailAssetUrl } from '../utils/asset-url';

export interface TemplateDocumentImageProps {
  assetBaseUrl: string;
  className?: string;
}

export const TemplateDocumentImage = ({ assetBaseUrl, className }: TemplateDocumentImageProps) => {
  return (
    <Section className={className}>
      <Row className="table-fixed">
        <Column />

        <Column>
          <Img
            className="mx-auto h-42"
            src={getEmailAssetUrl(BBAK_EMAIL_ASSET_BASE_URL, 'static/document.png')}
            alt="B-BAK"
          />
        </Column>

        <Column />
      </Row>
    </Section>
  );
};

export default TemplateDocumentImage;
