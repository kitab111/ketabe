import { BrandLogo } from '@components/brand-logo';
import { IconButton } from '@components/icon-button';

export function mountSharedBrandLogos(): void {
  const headerLogoMount = document.getElementById('headerLogoMount');
  if (headerLogoMount) {
    headerLogoMount.innerHTML = BrandLogo({ id: 'brandLogo', href: './index.html' });
  }

  const footerLogoMount = document.getElementById('footerLogoMount');
  if (footerLogoMount) {
    footerLogoMount.innerHTML = BrandLogo({ isInvertedColor: true });
  }

  const searchButtonMount = document.getElementById('searchButtonMount');
  if (searchButtonMount) {
    searchButtonMount.innerHTML = IconButton({
      id: 'headerSearchBtn',
      symbol: '⌕',
      title: 'بحث'
    });
  }
}
