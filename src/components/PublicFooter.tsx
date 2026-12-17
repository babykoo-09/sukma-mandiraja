import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT, VILLAGES, tr } from '../data/translations';
import { SukmaLogo } from './SukmaLogo';

export function PublicFooter() {
  const { language, setLanguage } = useLanguage();

  return (
    <footer className="border-t border-[#d8dcd3] bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 */}
          <div>
            <SukmaLogo variant="full" />
            <p className="mt-2 text-[12px] font-bold text-[#235c45]">
              {tr(UI_TEXT.tagline, language)}
            </p>
            <p className="mt-1.5 text-[13px] leading-[1.45] text-[#56615b]">
              {tr(UI_TEXT.footer.desc, language)}
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <p className="text-[14px] font-bold text-[#18241f]">
              {tr(UI_TEXT.footer.publicLinks, language)}
            </p>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#56615b]">
              <li>
                <Link to="/" className="hover:text-[#235c45] transition-colors">
                  {tr(UI_TEXT.nav.home, language)}
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="hover:text-[#235c45] transition-colors">
                  {tr(UI_TEXT.nav.catalog, language)}
                </Link>
              </li>
              <li>
                <Link to="/catalog?cat=bamboo" className="hover:text-[#235c45] transition-colors">
                  {language === 'id' ? 'Anyaman Bambu & Kriya' : 'Bamboo & Crafts'}
                </Link>
              </li>
              <li>
                <Link to="/catalog?cat=sugar_spice" className="hover:text-[#235c45] transition-colors">
                  {language === 'id' ? 'Gula Kelapa & Rempah' : 'Coconut Sugar & Spices'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <p className="text-[14px] font-bold text-[#18241f]">
              {tr(UI_TEXT.footer.portalLinks, language)}
            </p>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#56615b]">
              <li>
                <Link to="/umkm" className="hover:text-[#235c45] transition-colors">
                  {language === 'id' ? 'Area UMKM' : 'MSME Area'}
                </Link>
              </li>
              <li>
                <Link to="/umkm/checklist" className="hover:text-[#235c45] transition-colors">
                  {language === 'id' ? 'Checklist Kesiapan' : 'Readiness Checklist'}
                </Link>
              </li>
              <li>
                <Link to="/umkm/apply" className="hover:text-[#235c45] transition-colors">
                  {language === 'id' ? 'Ajukan Fasilitasi' : 'Apply Facilitation'}
                </Link>
              </li>
              <li>
                <Link to="/login" className="font-semibold text-[#235c45] hover:underline">
                  {language === 'id' ? 'Login / Daftar Akun' : 'Login / Register'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <p className="text-[14px] font-bold text-[#18241f]">
              {language === 'id' ? 'Sentra Desa Mandiraja' : 'Mandiraja Villages'}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[13.5px] text-[#56615b]">
              {VILLAGES.map((village) => (
                <li key={village}>
                  <Link
                    to={`/catalog?village=${encodeURIComponent(village)}`}
                    className="hover:text-[#235c45] transition-colors"
                  >
                    {village}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#d8dcd3] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-sm font-bold text-[#235c45]">SUKMA</span>
            <p className="text-[12px] text-[#56615b]">{tr(UI_TEXT.footer.copyright, language)}</p>
          </div>

          <div className="hidden md:flex items-center gap-2 text-[12px] font-bold">
            <button
              type="button"
              onClick={() => setLanguage('id')}
              className={`rounded-full px-3 py-1 transition-colors ${
                language === 'id'
                  ? 'bg-[#172922] text-white'
                  : 'bg-[#f3f4ef] text-[#56615b] hover:text-[#18241f]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-full px-3 py-1 transition-colors ${
                language === 'en'
                  ? 'bg-[#172922] text-white'
                  : 'bg-[#f3f4ef] text-[#56615b] hover:text-[#18241f]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
