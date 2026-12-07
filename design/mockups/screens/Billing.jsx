import { BarChart3, FileCheck2, FileText, Landmark, MessageCircle, Package, Settings, Truck, Users } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import { Anim, BellButton, Chip, Cursor, Frame, grow, Label, pop, QrCode, SearchBox, Swap, Toast, Top, UserChip, Window } from '../kit.jsx';

const product = products.find((item) => item.id === 'billing');
const ACCENT = product.accent;

const ITEMS = [
  ['PVC pipe 1" · 6 m', '3917', '120', '₹185', '₹22,200', 0.6],
  ['Ball valve 1" brass', '8481', '40', '₹320', '₹12,800', 1.0],
  ['Teflon tape 12 mm', '3919', '200', '₹18', '₹3,600', 1.4],
];

const COLS = 'grid grid-cols-[1fr_42px_34px_46px_64px] gap-[6px]';

function Invoice() {
  return (
    <div className="absolute left-[26px] top-[84px] h-[508px] w-[450px] rounded-[18px] border border-line bg-white p-[18px] shadow-[0_20px_40px_-30px_rgba(30,27,75,.4)]">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-[10px]">
          <span className="grid size-[36px] place-items-center rounded-[10px] text-[12px] font-bold text-white" style={{ background: ACCENT }}>
            SG
          </span>
          <div>
            <p className="text-[13px] font-semibold">Shree Ganesh Traders</p>
            <p className="text-[9.5px] text-muted">GSTIN 27AABCS1429B1Z5 · Pune</p>
          </div>
        </div>
        <div className="text-right">
          <Label>Tax invoice</Label>
          <p className="mt-[3px] font-mono text-[11px] font-semibold">INV/26-27/0412</p>
          <p className="text-[9.5px] text-muted">07 Dec 2026</p>
        </div>
      </div>

      <div className="mt-[14px] rounded-[12px] bg-mist px-[12px] py-[9px] text-[10.5px]">
        <span className="text-muted">Bill to · </span>
        <span className="font-semibold">Mehta Hardware, Nashik</span>
        <span className="text-muted"> · GSTIN 27AAFFM8821K1ZQ</span>
      </div>

      <div className={`${COLS} mt-[14px] border-b border-line pb-[6px] font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted`}>
        <span>Item</span>
        <span>HSN</span>
        <span>Qty</span>
        <span>Rate</span>
        <span className="text-right">Taxable</span>
      </div>
      {ITEMS.map(([name, hsn, qty, rate, taxable, at]) => (
        <Anim key={name} k={pop(at, 11.3, 6)} className={`${COLS} border-b border-line py-[8px] text-[11px]`}>
          <span className="font-semibold">{name}</span>
          <span className="font-mono text-[10px] text-muted">{hsn}</span>
          <span className="tnum">{qty}</span>
          <span className="tnum">{rate}</span>
          <span className="tnum text-right font-semibold">{taxable}</span>
        </Anim>
      ))}

      <Anim k={pop(1.9, 11.3, 6)} className="ml-auto mt-[10px] w-[210px] space-y-[4px] text-[11px]">
        {[
          ['Taxable value', '₹38,600'],
          ['CGST 9%', '₹3,474'],
          ['SGST 9%', '₹3,474'],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between">
            <span className="text-muted">{label}</span>
            <span className="tnum">{value}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-line pt-[5px] text-[14px] font-semibold">
          <span>Total</span>
          <span className="tnum">₹45,548</span>
        </div>
      </Anim>

      <div className="absolute inset-x-[18px] bottom-[18px]">
        <Anim k={[[0, 'opacity:1'], [4.1, 'opacity:1'], [4.35, 'opacity:0'], [11.6, 'opacity:0'], [11.9, 'opacity:1']]} className="absolute inset-x-0 bottom-0">
          <span className="flex h-[42px] items-center justify-center gap-[8px] rounded-[12px] text-[12.5px] font-semibold text-white" style={{ background: ACCENT }}>
            <FileCheck2 size={15} /> Generate e-invoice & e-way bill
          </span>
        </Anim>
        <Anim k={pop(4.4, 11.3, 12)} className="flex gap-[14px] rounded-[14px] bg-mist p-[12px]">
          <span className="rounded-[8px] bg-white p-[5px]">
            <QrCode size={70} seed={412} />
          </span>
          <div className="min-w-0 flex-1 text-[10.5px]">
            <div className="flex items-center justify-between">
              <span className="font-semibold">e-Invoice · IRN generated</span>
              <Chip color="#16a34a">Valid</Chip>
            </div>
            <p className="mt-[4px] truncate font-mono text-[9.5px] text-muted">IRN 7b1f09c4e2…d84a93c</p>
            <p className="font-mono text-[9.5px] text-muted">Ack 1124 2600 8841</p>
            <Anim k={pop(5.2, 11.3, 6)} className="mt-[7px] flex items-center gap-[6px] rounded-[8px] bg-white px-[8px] py-[5px]">
              <Truck size={12} style={{ color: ACCENT }} />
              <span className="font-semibold">EWB 3410 2297 6612</span>
              <span className="text-muted">· MH12 AB 4521</span>
            </Anim>
          </div>
        </Anim>
      </div>
    </div>
  );
}

function Month() {
  const stats = [
    ['Sales', [[0, '₹6,12,880'], [2.2, '₹6,58,428']]],
    ['Output GST', [[0, '₹1,08,214'], [2.2, '₹1,15,162']]],
    ['Input credit', [[0, '₹71,940']]],
    ['Net payable', [[0, '₹36,274'], [2.2, '₹43,222']]],
  ];
  return (
    <div className="absolute left-[490px] top-[84px] h-[178px] w-[311px] rounded-[18px] bg-mist p-[14px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">December so far</p>
        <span className="text-[10px] text-muted"><Swap items={[[0, '37 invoices'], [2.2, '38 invoices']]} /></span>
      </div>
      <div className="mt-[10px] grid grid-cols-2 gap-[8px]">
        {stats.map(([label, values]) => (
          <div key={label} className="rounded-[12px] bg-white px-[11px] py-[9px]">
            <Label>{label}</Label>
            <p className="tnum mt-[5px] text-[15px] font-semibold tracking-[-0.02em]">
              <Swap items={values} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Returns() {
  const forms = [
    ['GSTR-1', 'Outward supplies · 412 invoices', 8.0],
    ['GSTR-3B', 'Summary & tax payment', 8.5],
  ];
  return (
    <div className="absolute left-[490px] top-[276px] h-[316px] w-[311px] rounded-[18px] border border-line p-[14px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">GST returns · November</p>
        <Chip color={ACCENT}>Due 11 Dec</Chip>
      </div>
      <div className="mt-[12px] space-y-[8px]">
        {forms.map(([form, sub, at]) => (
          <div key={form} className="rounded-[12px] bg-mist p-[11px]">
            <div className="flex items-center justify-between">
              <span>
                <span className="block text-[12px] font-semibold">{form}</span>
                <span className="block text-[9.5px] text-muted">{sub}</span>
              </span>
              <Swap
                className="justify-items-end"
                items={[
                  [0, <Chip key="a" color="#6f7180">Draft</Chip>],
                  [at + 0.8, <Chip key="b" color="#16a34a">Ready to file</Chip>],
                  [10.2, <Chip key="c" color={ACCENT}>Filed ✓</Chip>],
                ]}
              />
            </div>
            <div className="mt-[8px] h-[5px] overflow-hidden rounded-full bg-white">
              <Anim k={grow(at, 0.8, 11.3, 'X')} className="h-full origin-left rounded-full" style={{ background: ACCENT }} />
            </div>
          </div>
        ))}
        <Anim k={pop(9.1, 11.3, 8)} className="flex items-center justify-between rounded-[12px] px-[11px] py-[9px] text-[10.5px]" style={{ background: '#fef3c7' }}>
          <span className="font-semibold text-[#92400e]">2B match 96% · 3 bills flagged</span>
          <span className="text-[#b45309]">Review</span>
        </Anim>
      </div>
      <div className="absolute inset-x-[14px] bottom-[14px]">
        <Swap
          className="w-full"
          items={[
            [0, <span key="a" className="flex h-[38px] w-[283px] items-center justify-center rounded-[11px] bg-ink text-[12px] font-semibold text-white">File both with EVC</span>],
            [10.2, <span key="b" className="flex h-[38px] w-[283px] items-center justify-center rounded-[11px] bg-[#16a34a] text-[12px] font-semibold text-white">✓ Filed · ARN AA2711260048Z</span>],
          ]}
        />
      </div>
    </div>
  );
}

export default function Billing() {
  return (
    <Frame bg="linear-gradient(160deg,#e6e6ff 0%,#f3f3ff 55%,#e3e4fb 100%)" product={product}>
      <Window nav={[FileText, Users, Package, Landmark, BarChart3, Settings]} active={0} accent={ACCENT}>
        <Top title="Invoices & GST" sub="Shree Ganesh Traders · FY 2026–27">
          <SearchBox placeholder="Search invoices, parties…" width={196} />
          <BellButton />
          <UserChip name="CA Joshi" initials="CJ" index={4} />
        </Top>
        <Invoice />
        <Month />
        <Returns />
      </Window>

      <Toast at={6.0} out={8.6} icon={MessageCircle} color="#16a34a" title="Invoice sent to Mehta Hardware" sub="PDF + e-way bill on WhatsApp & email" className="left-[530px] top-[22px]" />

      <Cursor
        path={[
          [0.3, 600, 700],
          [3.4, 520, 640],
          [3.9, 362, 595],
          [4.4, 362, 595],
          [6.2, 600, 470],
          [9.3, 600, 470],
          [9.8, 756, 601],
          [10.4, 756, 601],
        ]}
        clicks={[
          [4.0, 362, 595],
          [9.95, 756, 601],
        ]}
      />
    </Frame>
  );
}
