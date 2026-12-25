import { Img } from '../components';
import { BBAK_EMAIL_ASSET_BASE_URL, getEmailAssetUrl } from '../utils/asset-url';

export interface TemplateImageProps {
  assetBaseUrl: string;
  className?: string;
  staticAsset: string;
}

export const TemplateImage = ({ assetBaseUrl, className, staticAsset }: TemplateImageProps) => {
  return (
    <Img className={className} src={getEmailAssetUrl(BBAK_EMAIL_ASSET_BASE_URL, `static/${staticAsset}`)} alt="" />
  );
};

export default TemplateImage;
