import { Link } from 'react-router-dom';
import { ArrowRight, Check, HandHelping } from 'lucide-react';
import { UmkmLayout } from '../../components/UmkmLayout';
import { useAuth } from '../../context/AuthContext';
import { usePortalData } from '../../context/PortalDataContext';
import { EXPORT_CHECKLIST_ITEMS, calculateReadinessScore } from '../../data/checklist';

export function UmkmChecklistPage() {
  const { currentUmkmId } = useAuth();
  const { umkms, toggleChecklistItem, toggleFacilitationRequest } = usePortalData();

  const umkm = umkms.find((u) => u.id === currentUmkmId) || umkms[0];
  const score = calculateReadinessScore(umkm.checklist.completedIds);
  const completedCount = umkm.checklist.completedIds.length;
  const requestedCount = umkm.checklist.facilitationRequestedIds.length;

  const stage1Items = EXPORT_CHECKLIST_ITEMS.filter((i) => i.stage === 1);
  const stage2Items = EXPORT_CHECKLIST_ITEMS.filter((i) => i.stage === 2);

  const renderStage = (
    stageNum: 1 | 2,
    title: string,
    subtitle: string,
    items: typeof stage1Items
  ) => {
    const stageDone = items.filter((i) => umkm.checklist.completedIds.includes(i.id)).length;
    return (
      <section className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 sm:rounded-[32px] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d8dcd3] pb-3.5 sm:pb-5">
          <div>
            <p className="text-[11px] font-bold text-[#235c45] sm:text-[12px]">Tahap {stageNum}</p>
            <h2 className="mt-0.5 font-display text-[17px] font-semibold text-[#18241f] sm:text-[22px]">
              {title}
            </h2>
            <p className="mt-1 text-[12.5px] text-[#56615b] sm:text-[14px]">{subtitle}</p>
          </div>
          <span className="rounded-full bg-[#f3f4ef] px-3 py-1 text-[11px] font-bold text-[#18241f] tabular-nums sm:px-3.5 sm:py-1.5 sm:text-[12px]">
            {stageDone}/{items.length} Terpenuhi
          </span>
        </div>

        <div className="mt-2 divide-y divide-[#d8dcd3] sm:mt-4">
          {items.map((item) => {
            const isChecked = umkm.checklist.completedIds.includes(item.id);
            const isRequested = umkm.checklist.facilitationRequestedIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    onClick={() => toggleChecklistItem(umkm.id, item.id)}
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isChecked
                        ? 'bg-[#235c45] text-white'
                        : 'border border-[#7a847c] bg-white text-transparent hover:border-[#235c45]'
                    }`}
                  >
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                  </button>

                  <div>
                    <button
                      type="button"
                      onClick={() => toggleChecklistItem(umkm.id, item.id)}
                      className="text-left font-display text-[15px] font-semibold leading-[1.35] text-[#18241f] hover:underline"
                    >
                      {item.label.id}
                    </button>
                    <p className="mt-1 text-[13px] leading-[1.45] text-[#56615b]">{item.hint.id}</p>
                  </div>
                </div>

                <div className="ml-10 flex items-center gap-2 sm:ml-0 shrink-0">
                  {isChecked ? (
                    <span className="rounded-full bg-[#dcf0e4] px-3.5 py-1.5 text-[12px] font-bold text-[#16422e] whitespace-nowrap">
                      Sudah Dimiliki
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleFacilitationRequest(umkm.id, item.id)}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[12px] font-bold transition-colors whitespace-nowrap ${
                        isRequested
                          ? 'bg-[#172922] text-white'
                          : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                      }`}
                    >
                      <HandHelping className="h-3.5 w-3.5" />
                      <span>
                        {isRequested ? 'Fasilitasi Diminta' : 'Minta Bantuan Fasilitasi'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <UmkmLayout>
      <div className="space-y-5 sm:space-y-8">
        <section className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 sm:rounded-[32px] sm:p-8">
          <div className="flex flex-col justify-between gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <div>
              <h1 className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[28px] sm:tracking-[-1.2px]">
                Checklist Kesiapan Ekspor UMKM
              </h1>
              <p className="mt-1 text-[13px] text-[#38433d] sm:mt-1.5 sm:text-[15px]">
                Centang kelengkapan yang sudah dimiliki atau tandai{' '}
                <strong className="text-[#18241f]">Minta Bantuan Fasilitasi</strong> untuk pendampingan
                Kecamatan Mandiraja.
              </p>
            </div>

            <div className="flex w-full items-center justify-between gap-3 rounded-[14px] bg-[#f3f4ef] px-3.5 py-2.5 sm:w-auto sm:justify-start sm:gap-4 sm:rounded-[16px] sm:px-5 sm:py-3.5 shrink-0">
              <div>
                <p className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">Skor Otomatis</p>
                <p className="font-display text-[24px] font-bold leading-none text-[#235c45] tabular-nums sm:text-[32px]">
                  {score}%
                </p>
              </div>
              <div className="h-8 w-px bg-[#d8dcd3] sm:h-10" />
              <div className="text-[11.5px] font-medium text-[#38433d] tabular-nums sm:text-[12px]">
                <p>
                  <strong className="text-[#18241f]">{completedCount}/8</strong> selesai
                </p>
                <p className="mt-0.5">
                  <strong className="text-[#235c45]">{requestedCount}</strong> butuh fasilitasi
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#e4e7de] sm:mt-5 sm:h-3">
            <div
              className="h-full rounded-full bg-[#235c45] transition-all duration-300"
              style={{ width: `${score}%` }}
            />
          </div>
        </section>

        {renderStage(
          1,
          'Fondasi Legalitas Dasar & Profil Produk',
          'Syarat wajib awal agar usaha terdata dalam direktori sentra UMKM Kecamatan Mandiraja.',
          stage1Items
        )}

        {renderStage(
          2,
          'Standar Legalitas Sektor, Kemasan & Sampel Ekspor',
          'Kelengkapan teknis agar produk layak masuk Katalog B2B dan agregasi pengiriman jarak jauh.',
          stage2Items
        )}

        <div className="flex flex-col items-start justify-between gap-4 rounded-[20px] bg-batik-dark p-4 text-white sm:flex-row sm:items-center sm:rounded-[32px] sm:p-8">
          <div>
            <p className="font-display text-[17px] font-bold text-white sm:text-[20px]">
              Siap Mengajukan Pendampingan atau Kurasi Produk?
            </p>
            <p className="mt-1 text-[12.5px] text-[#cfd7d1] sm:text-[14px]">
              Item yang ditandai &ldquo;Minta Bantuan Fasilitasi&rdquo; ({requestedCount} item) akan
              otomatis terlampir pada formulir pengajuan Anda.
            </p>
          </div>
          <Link
            to="/umkm/apply"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[16px] bg-[#235c45] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#194734] sm:w-auto whitespace-nowrap shrink-0"
          >
            <span>Lanjut Ajukan Fasilitasi</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </UmkmLayout>
  );
}
