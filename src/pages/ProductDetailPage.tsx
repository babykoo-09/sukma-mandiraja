import { useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';
import { ResilientImage } from '../components/ResilientImage';
import { useLanguage } from '../context/LanguageContext';
import { usePortalData } from '../context/PortalDataContext';
import { CATEGORY_LABELS, UI_TEXT, tr } from '../data/translations';
import type { BuyerInquiry } from '../types';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const { products, submitBuyerInquiry } = usePortalData();

  const product = products.find((p) => p.slug === slug && p.isPublishedGlobal);

  const [companyName, setCompanyName] = useState('');
  const [destinationCountryCity, setDestinationCountryCity] = useState('');
  const [contactEmailOrWa, setContactEmailOrWa] = useState('');
  const [estimatedVolume, setEstimatedVolume] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<BuyerInquiry | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!product) return;

    if (
      !companyName.trim() ||
      !destinationCountryCity.trim() ||
      !contactEmailOrWa.trim() ||
      !estimatedVolume.trim()
    ) {
      setErrorMsg(
        language === 'id'
          ? 'Harap lengkapi seluruh kolom wajib bertanda bintang (*).'
          : 'Please complete all required fields marked with (*).'
      );
      return;
    }

    const created = submitBuyerInquiry({
      productId: product.id,
      companyName,
      destinationCountryCity,
      contactEmailOrWa,
      estimatedVolume,
      message,
    });

    if (created) {
      setSubmittedInquiry(created);
      setErrorMsg('');
      setCompanyName('');
      setDestinationCountryCity('');
      setContactEmailOrWa('');
      setEstimatedVolume('');
      setMessage('');
    }
  };

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-batik">
        <PublicHeader />
        <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
          <div className="rounded-[24px] border border-[#d8dcd3] bg-white/95 p-8 shadow-[0_12px_32px_rgba(23,41,34,0.06)]">
            <h1 className="font-display text-[22px] font-bold tracking-[-0.6px] text-[#18241f] sm:text-[28px]">
              {language === 'id'
                ? 'Produk Tidak Ditemukan atau Belum Tayang'
                : 'Product Not Found or Unpublished'}
            </h1>
            <p className="mt-2 max-w-md text-[14px] text-[#38433d] sm:text-[15px]">
              {language === 'id'
                ? 'Produk yang Anda cari mungkin sedang dalam proses kurasi Kecamatan Mandiraja.'
                : 'The requested product may still be under district curator review.'}
            </p>
            <Link
              to="/catalog"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-[16px] bg-[#235c45] px-5 text-[14px] font-bold text-white hover:bg-[#194734]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{tr(UI_TEXT.pdp.backToCatalog, language)}</span>
            </Link>
          </div>
        </main>
        <PublicFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-batik">
      <PublicHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-[1280px] px-4 pt-5 pb-14 sm:px-6 sm:pt-6 sm:pb-16">
          <div className="flex flex-col items-start gap-2 text-[13px] text-[#56615b] sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/catalog"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#d8dcd3] bg-white px-3.5 font-bold text-[#18241f] hover:bg-[#f3f4ef]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{tr(UI_TEXT.pdp.backToCatalog, language)}</span>
            </Link>
            <div className="flex flex-wrap items-center gap-1.5">
              <span>{tr(CATEGORY_LABELS[product.category], language)}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#18241f]">{tr(product.name, language)}</span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 sm:mt-6 lg:grid-cols-12 lg:gap-8">
            {/* Left: Large Pin Card + B2B Specs */}
            <div className="space-y-4 sm:space-y-6 lg:col-span-7">
              <div className="relative overflow-hidden rounded-[20px] bg-[#f3f4ef] shadow-[0_12px_32px_rgba(23,41,34,0.08)] sm:rounded-[32px]">
                <ResilientImage
                  src={product.imageUrl}
                  alt={tr(product.name, language)}
                  aspectClass="aspect-[4/3]"
                />
                <span className="absolute bottom-2.5 left-2.5 inline-flex max-w-[calc(100%-20px)] items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold leading-none text-[#18241f] sm:bottom-4 sm:left-4 sm:px-4 sm:py-2 sm:text-[12px]">
                  <MapPin className="h-3 w-3 shrink-0 text-[#235c45] sm:h-3.5 sm:w-3.5" />
                  <span className="truncate">
                    Desa {product.village} · {product.umkmName}
                  </span>
                </span>
              </div>

              <div className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 sm:rounded-[32px] sm:p-8">
                <h1 className="font-display text-[20px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[32px] sm:tracking-[-1.2px]">
                  {tr(product.name, language)}
                </h1>
                <p className="mt-2.5 text-[13.5px] leading-[1.48] text-[#38433d] sm:mt-3 sm:text-[16px]">
                  {tr(product.description, language)}
                </p>

                <div className="mt-5 border-t border-[#d8dcd3] pt-5">
                  <p className="text-[12px] font-bold text-[#56615b]">
                    {tr(UI_TEXT.pdp.verifiedCredentials, language)}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.legalities.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#dcf0e4] px-3.5 py-1.5 text-[12px] font-bold text-[#16422e]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>{badge}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-[#d8dcd3] pt-5">
                  <h2 className="font-display text-[17px] font-semibold text-[#18241f] sm:text-[18px]">
                    {tr(UI_TEXT.pdp.tradeSpecsTitle, language)}
                  </h2>
                  <dl className="mt-3 divide-y divide-[#d8dcd3] text-[14px]">
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[#56615b] sm:text-[14px]">
                        {tr(UI_TEXT.pdp.moq, language)}
                      </dt>
                      <dd className="font-bold text-[#18241f] tabular-nums sm:col-span-2">
                        {tr(product.specs.moq, language)}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[#56615b] sm:text-[14px]">
                        {tr(UI_TEXT.pdp.capacity, language)}
                      </dt>
                      <dd className="font-bold text-[#18241f] tabular-nums sm:col-span-2">
                        {tr(product.specs.monthlyCapacity, language)}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[#56615b] sm:text-[14px]">
                        {tr(UI_TEXT.pdp.shelfLife, language)}
                      </dt>
                      <dd className="font-medium text-[#18241f] tabular-nums sm:col-span-2">
                        {tr(product.specs.shelfLife, language)}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[#56615b] sm:text-[14px]">
                        {tr(UI_TEXT.pdp.packaging, language)}
                      </dt>
                      <dd className="font-medium text-[#18241f] break-words sm:col-span-2">
                        {tr(product.specs.packagingType, language)}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[#56615b] sm:text-[14px]">
                        {tr(UI_TEXT.pdp.hsCode, language)}
                      </dt>
                      <dd className="font-bold text-[#18241f] tabular-nums sm:col-span-2">
                        {product.specs.hsCode}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="text-[12px] font-medium text-[#56615b] sm:text-[14px]">
                        {tr(UI_TEXT.pdp.fobIndicative, language)}
                      </dt>
                      <dd className="font-bold text-[#235c45] tabular-nums sm:col-span-2">
                        {tr(product.specs.fobIndicative, language)}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* Right: Request Sample / RFQ Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 shadow-[0_8px_24px_rgba(23,41,34,0.04)] sm:rounded-[32px] sm:p-8 lg:sticky lg:top-22">
                <h2 className="font-display text-[17px] font-semibold leading-[1.25] text-[#18241f] sm:text-[22px]">
                  {tr(UI_TEXT.pdp.rfqTitle, language)}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.45] text-[#56615b] sm:mt-2 sm:text-[14px]">
                  {tr(UI_TEXT.pdp.rfqSubtitle, language)}
                </p>

                {submittedInquiry ? (
                  <div className="mt-5 rounded-[16px] bg-[#dcf0e4] p-5 text-[#16422e]">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                      <div>
                        <h3 className="font-display text-[16px] font-bold">
                          {tr(UI_TEXT.pdp.rfqSuccessTitle, language)}
                        </h3>
                        <p className="mt-1 text-[14px]">
                          {tr(UI_TEXT.pdp.rfqSuccessDesc, language)}
                        </p>
                      </div>
                    </div>

                    <dl className="mt-4 space-y-1.5 border-t border-[#16422e]/20 pt-3 text-[13px]">
                      <div className="flex justify-between gap-4">
                        <dt>Kode Tiket:</dt>
                        <dd className="font-bold tabular-nums">{submittedInquiry.inquiryCode}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Institusi:</dt>
                        <dd className="font-bold text-right">{submittedInquiry.companyName}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Tujuan:</dt>
                        <dd className="font-semibold text-right">
                          {submittedInquiry.destinationCountryCity}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Volume:</dt>
                        <dd className="font-semibold text-right tabular-nums">
                          {submittedInquiry.estimatedVolume}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() => setSubmittedInquiry(null)}
                      className="mt-5 h-10 w-full rounded-[16px] bg-white px-4 text-[14px] font-bold text-[#18241f] hover:bg-[#f3f4ef]"
                    >
                      {tr(UI_TEXT.pdp.sendAnotherRfq, language)}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    {errorMsg && (
                      <div className="rounded-[16px] bg-[#fdf1ed] px-4 py-3 text-[13px] font-semibold text-[#9e3a20]">
                        {errorMsg}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="rfq-company"
                        className="mb-1.5 block text-[13px] font-semibold text-[#18241f] sm:text-[14px]"
                      >
                        {tr(UI_TEXT.pdp.companyLabel, language)}
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder={tr(UI_TEXT.pdp.companyPlaceholder, language)}
                        className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c] sm:text-[15px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-destination"
                        className="mb-1.5 block text-[13px] font-semibold text-[#18241f] sm:text-[14px]"
                      >
                        {tr(UI_TEXT.pdp.destinationLabel, language)}
                      </label>
                      <input
                        id="rfq-destination"
                        type="text"
                        required
                        value={destinationCountryCity}
                        onChange={(e) => setDestinationCountryCity(e.target.value)}
                        placeholder={tr(UI_TEXT.pdp.destinationPlaceholder, language)}
                        className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c] sm:text-[15px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-contact"
                        className="mb-1.5 block text-[13px] font-semibold text-[#18241f] sm:text-[14px]"
                      >
                        {tr(UI_TEXT.pdp.contactLabel, language)}
                      </label>
                      <input
                        id="rfq-contact"
                        type="text"
                        required
                        value={contactEmailOrWa}
                        onChange={(e) => setContactEmailOrWa(e.target.value)}
                        placeholder={tr(UI_TEXT.pdp.contactPlaceholder, language)}
                        className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c] sm:text-[15px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-volume"
                        className="mb-1.5 block text-[13px] font-semibold text-[#18241f] sm:text-[14px]"
                      >
                        {tr(UI_TEXT.pdp.volumeLabel, language)}
                      </label>
                      <input
                        id="rfq-volume"
                        type="text"
                        required
                        value={estimatedVolume}
                        onChange={(e) => setEstimatedVolume(e.target.value)}
                        placeholder={tr(UI_TEXT.pdp.volumePlaceholder, language)}
                        className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c] sm:text-[15px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-notes"
                        className="mb-1.5 block text-[13px] font-semibold text-[#18241f] sm:text-[14px]"
                      >
                        {tr(UI_TEXT.pdp.notesLabel, language)}
                      </label>
                      <textarea
                        id="rfq-notes"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={tr(UI_TEXT.pdp.notesPlaceholder, language)}
                        className="pin-input w-full px-4 py-2.5 text-[14px] placeholder:text-[#7a847c] sm:text-[15px]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="h-11 w-full rounded-[16px] bg-[#235c45] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#194734] pin-focus-ring"
                    >
                      {tr(UI_TEXT.pdp.submitRfq, language)}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
