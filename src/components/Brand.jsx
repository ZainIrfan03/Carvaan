import { BRAND, ROUTES } from '../../shared/site.cjs';

export default function Brand({ linked = true, size = 40 }) {
  const contents = <>
    <img className="brand__mark" src={BRAND.logo} srcSet={BRAND.logo + ' 1x, ' + BRAND.largeLogo + ' 2x'} width={size} height={size} alt="" />
    <span className="brand__name">{BRAND.name}</span>
  </>;
  return linked
    ? <a className="brand" href={ROUTES.home} aria-label={BRAND.name + ' home'}>{contents}</a>
    : <div className="brand">{contents}</div>;
}
