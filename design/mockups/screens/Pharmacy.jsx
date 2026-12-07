import { AlertTriangle, BarChart3, Boxes, MessageCircle, Pill, Printer, ReceiptText, ScanLine, Search, Settings, Truck } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import { Anim, BellButton, Callout, Chip, Cursor, fade, Frame, Label, pop, steps, Swap, Toast, Top, UserChip, Window } from '../kit.jsx';

const product = products.find((item) => item.id === 'pharmacy');
const ACCENT = product.accent;

const BILL = [
  ['Paracetamol 650 mg', '15 tabs', 'B-7741', 'Mar 27', '2', '₹60.00', 1.5],
  ['Pantoprazole 40 mg', '15 tabs', 'B-3120', 'Jun 27', '1', '₹145.00', 2.2],
  ['Azithromycin 500 mg', '3 tabs', 'B-0918', 'Apr 27', '1', '₹119.00', 2.8],
];

const SUGGEST = [
  ['Paracetamol 650 mg', 'Stock 42'],
  ['Paracetamol 500 mg', 'Stock 120'],
  ['Paracetamol syrup', 'Stock 18'],
];

const EXPIRY = [
  ['Amoxicillin 250 syrup', 'B-2207 · 14 units', '54 days'],
  ['Vitamin D3 60K', 'B-1934 · 8 units', '82 days'],
  ['Insulin glargine', 'B-4410 · 6 units · cold', '96 days'],
];

const STOCK = [
  ['Pantoprazole 40 mg', 86, 30],
  ['Azithromycin 500 mg', 54, 20],
  ['Cetirizine 10 mg', 120, 40],
];

const COLS = 'grid grid-cols-[1fr_62px_48px_28px_62px] items-center gap-[6px]';

function Billing() {
  const typed = ['P', 'Pa', 'Par', 'Para'].map((text, i) => [
    0.3 + i * 0.15,
    <span key={text} className="flex items-center gap-[1px]">
      {text}
      <span className="h-[15px] w-[1.5px]" style={{ background: ACCENT }} />
    </span>,
  ]);
  return (
    <div className="absolute left-[26px] top-[84px] h-[508px] w-[460px] rounded-[18px] border border-line p-[16px]">
      <div className="flex gap-[8px]">
        <div className="flex h-[40px] flex-1 items-center gap-[8px] rounded-[12px] px-[12px] text-[12.5px] ring-2" style={{ '--tw-ring-color': `${ACCENT}55` }}>
          <Search size={14} className="text-muted" />
          <span className="font-semibold">
            <Swap items={[[0, <span key="p" className="font-normal text-muted">Search medicine or scan…</span>], ...typed, [1.45, '']]} />
          </span>
        </div>
        <span className="flex h-[40px] items-center gap-[6px] rounded-[12px] bg-mist px-[12px] text-[11px] font-semibold">
          <ScanLine size={14} />
          <Swap items={[[0, 'Scan'], [2.1, 'Scanned ✓'], [3.0, 'Scan']]} />
        </span>
      </div>

      <div className={`${COLS} mt-[14px] px-[4px] font-mono text-[9px] uppercase tracking-[0.12em] text-muted`}>
        <span>Medicine</span>
        <span>Batch</span>
        <span>Exp</span>
        <span>Qty</span>
        <span className="text-right">Amount</span>
      </div>
      <div className="mt-[6px] space-y-[6px]">
        {BILL.map(([name, pack, batch, exp, qty, amount, at]) => (
          <Anim key={name} k={pop(at, 11.3, 8)} className={`${COLS} h-[48px] rounded-[12px] bg-mist px-[10px] text-[11.5px]`}>
            <span>
              <span className="block font-semibold">{name}</span>
              <span className="block text-[10px] text-muted">{pack}</span>
            </span>
            <span className="font-mono text-[10px]">{batch}</span>
            <span className="text-[10.5px] text-muted">{exp}</span>
            <span className="tnum font-semibold">{qty}</span>
            <span className="tnum text-right font-semibold">{amount}</span>
          </Anim>
        ))}
      </div>
      <Anim k={pop(3.1, 11.3, 8)} className="mt-[10px] flex gap-[6px]">
        <Chip color="#0f766e">Mr. Joshi · +91 98901 22417</Chip>
        <Chip color="#6f7180">Rx · Dr. S. Kulkarni attached</Chip>
      </Anim>

      <Anim k={pop(0.75, 1.45, 6)} className="absolute inset-x-[16px] top-[62px] z-10 rounded-[14px] bg-white p-[6px] shadow-[0_20px_40px_-18px_rgba(0,0,0,.35)] ring-1 ring-black/5">
        {SUGGEST.map(([name, stock], i) => (
          <div key={name} className="flex h-[36px] items-center gap-[10px] rounded-[10px] px-[10px] text-[12px]" style={i === 0 ? { background: `${ACCENT}14` } : undefined}>
            <Pill size={13} style={{ color: ACCENT }} />
            <span className="flex-1 font-semibold">{name}</span>
            <span className="text-[10.5px] text-muted">{stock}</span>
          </div>
        ))}
      </Anim>

      <div className="absolute inset-x-[16px] bottom-[16px]">
        <div className="space-y-[6px] rounded-[14px] bg-mist p-[12px] text-[11.5px]">
          <div className="flex justify-between text-muted">
            <span>Subtotal · 3 items</span>
            <span className="tnum">
              <Swap items={[[0, '₹0.00'], [1.5, '₹60.00'], [2.2, '₹205.00'], [2.8, '₹324.00']]} />
            </span>
          </div>
          <div className="flex justify-between text-muted">
            <span>Discount 10% · GST included</span>
            <span className="tnum">
              <Swap items={[[0, '− ₹0.00'], [1.5, '− ₹6.00'], [2.2, '− ₹20.50'], [2.8, '− ₹32.40']]} />
            </span>
          </div>
          <div className="flex justify-between border-t border-dashed border-line pt-[7px] text-[15px] font-semibold">
            <span>Total</span>
            <span className="tnum">
              <Swap items={[[0, '₹0'], [1.5, '₹54'], [2.2, '₹184.50'], [2.8, '₹291.60']]} />
            </span>
          </div>
        </div>
        <div className="mt-[10px]">
          <Swap
            className="w-full"
            items={[
              [
                0,
                <span key="a" className="flex h-[42px] w-[428px] items-center justify-center gap-[8px] rounded-[12px] bg-ink text-[12.5px] font-semibold text-white">
                  <Printer size={14} /> Print & send bill on WhatsApp
                </span>,
              ],
              [
                3.6,
                <span key="b" className="flex h-[42px] w-[428px] items-center justify-center gap-[8px] rounded-[12px] text-[12.5px] font-semibold text-white" style={{ background: ACCENT }}>
                  ✓ Billed in 21 seconds · INV-88214
                </span>,
              ],
            ]}
          />
        </div>
      </div>
    </div>
  );
}

function Expiry() {
  return (
    <div className="absolute left-[500px] top-[84px] h-[246px] w-[301px] rounded-[18px] border border-line p-[14px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">Expiring soon</p>
        <Chip color="#d97706">
          <AlertTriangle size={11} strokeWidth={2.4} /> 3 batches
        </Chip>
      </div>
      <div className="mt-[10px] space-y-[6px]">
        {EXPIRY.map(([name, meta, days], i) => (
          <Anim
            key={name}
            k={steps([[0, 'background:#f4f5f7'], [4.3 + i * 0.12, 'background:#fef3c7']], 0.3)}
            className="flex h-[42px] items-center gap-[10px] rounded-[11px] px-[10px]"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11.5px] font-semibold">{name}</span>
              <span className="block truncate text-[9.5px] text-muted">{meta}</span>
            </span>
            <span className="tnum text-[10.5px] font-semibold text-[#b45309]">{days}</span>
          </Anim>
        ))}
      </div>
      <div className="absolute inset-x-[14px] bottom-[14px]">
        <Swap
          className="w-full"
          items={[
            [0, <span key="a" className="flex h-[32px] w-[273px] items-center justify-center rounded-[10px] border border-line text-[11px] font-semibold">Return 3 batches to distributor</span>],
            [5.3, <span key="b" className="flex h-[32px] w-[273px] items-center justify-center rounded-[10px] bg-[#16a34a] text-[11px] font-semibold text-white">✓ Return note RN-219 created</span>],
          ]}
        />
      </div>
    </div>
  );
}

function Stock() {
  return (
    <div className="absolute left-[500px] top-[344px] h-[248px] w-[301px] rounded-[18px] bg-mist p-[14px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">Stock & reorders</p>
        <Label>Auto</Label>
      </div>
      <div className="mt-[10px] rounded-[12px] bg-white p-[10px]">
        <div className="flex items-center justify-between text-[11.5px]">
          <span className="font-semibold">Paracetamol 650 mg</span>
          <Swap
            items={[
              [0, <Chip key="a" color="#16a34a">In stock</Chip>],
              [8.1, <Chip key="b" color="#e11d48">Low stock</Chip>],
            ]}
          />
        </div>
        <div className="mt-[7px] flex items-center gap-[8px]">
          <span className="h-[6px] flex-1 overflow-hidden rounded-full bg-mist">
            <Anim
              k={steps([[0, `transform:scaleX(.42);background:${ACCENT}`], [3.6, `transform:scaleX(.4);background:${ACCENT}`], [8.1, 'transform:scaleX(.4);background:#e11d48']], 0.6)}
              className="block h-full origin-left rounded-full"
              style={{ background: ACCENT }}
            />
          </span>
          <span className="tnum text-[10px] text-muted">
            <Swap items={[[0, '42 strips'], [3.6, '40 strips']]} /> · min 40
          </span>
        </div>
      </div>
      <div className="mt-[8px] space-y-[5px]">
        {STOCK.map(([name, qty, min]) => (
          <div key={name} className="flex items-center justify-between px-[4px] text-[10.5px]">
            <span>{name}</span>
            <span className="tnum text-muted">
              {qty} · min {min}
            </span>
          </div>
        ))}
      </div>
      <Anim k={pop(8.6, 11.3, 12)} className="absolute inset-x-[14px] bottom-[14px] rounded-[12px] bg-ink p-[11px] text-white">
        <div className="flex items-center gap-[8px] text-[11.5px] font-semibold">
          <Truck size={14} /> PO-1182 · Sai Distributors
        </div>
        <p className="mt-[3px] text-[10px] text-white/60">Paracetamol 650 mg · 200 strips · ₹5,400</p>
        <Anim k={fade(9.4)} className="mt-[6px] flex items-center gap-[6px] text-[10.5px] font-semibold text-[#4ade80]">
          <MessageCircle size={12} /> Sent to distributor on WhatsApp
        </Anim>
      </Anim>
    </div>
  );
}

export default function Pharmacy() {
  return (
    <Frame bg="linear-gradient(160deg,#d9f4f0 0%,#eefaf8 55%,#d6f1ec 100%)" product={product}>
      <Window nav={[ReceiptText, Pill, Boxes, Truck, BarChart3, Settings]} active={0} accent={ACCENT}>
        <Top title="Counter billing" sub="Arogya Medicals · Kothrud, Pune">
          <span className="flex h-[38px] items-center rounded-full bg-mist px-[14px] text-[11.5px] font-semibold">Counter 1 · Shift A</span>
          <BellButton />
          <UserChip name="Snehal" initials="S" index={3} />
        </Top>
        <Billing />
        <Expiry />
        <Stock />
      </Window>

      <Callout at={4.6} out={7.6} className="left-[150px] top-[436px]">
        Earliest-expiry batch picked automatically
      </Callout>
      <Toast at={9.6} icon={Truck} color={ACCENT} title="Reorder placed before stock-out" sub="Delivery expected tomorrow, 11 AM" className="left-[560px] top-[22px]" />

      <Cursor
        path={[
          [0.2, 420, 700],
          [1.0, 300, 210],
          [1.5, 300, 210],
          [3.2, 366, 597],
          [3.8, 366, 597],
          [4.8, 760, 343],
          [5.5, 760, 343],
          [6.8, 640, 480],
        ]}
        clicks={[
          [1.3, 300, 210],
          [3.45, 366, 597],
          [5.05, 760, 343],
        ]}
      />
    </Frame>
  );
}
