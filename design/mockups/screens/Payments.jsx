import { ArrowLeftRight, BarChart3, Building2, CreditCard, Landmark, LayoutGrid, Link2, Settings, Smartphone, Wallet } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import {
  Anim,
  AreaChart,
  BellButton,
  Chip,
  Cursor,
  Frame,
  grow,
  Label,
  pop,
  SearchBox,
  steps,
  Swap,
  Toast,
  Top,
  UserChip,
  Window,
} from '../kit.jsx';

const product = products.find((item) => item.id === 'payments');
const ACCENT = product.accent;

const STATUS = { Success: '#16a34a', Refunded: '#6f7180', Failed: '#e11d48' };
const METHODS = [
  ['UPI', 68, ACCENT],
  ['Cards', 21, '#0f766e'],
  ['Netbanking', 8, '#5eead4'],
  ['Wallets', 3, '#ccfbf1'],
];

const ROWS = [
  ['10:41', 'Pooja D.', 'Netbanking', '₹1,299', 'Success'],
  ['10:38', 'Imran S.', 'UPI', '₹899', 'Refunded'],
  ['10:36', 'Neha T.', 'UPI', '₹3,450', 'Success'],
  ['10:31', 'Arvind K.', 'Card ••1881', '₹749', 'Failed'],
];

const GRID = 'grid h-[42px] grid-cols-[52px_96px_1fr_70px_78px] items-center border-t border-line px-[16px] text-[11.5px]';

function Row({ row, highlight }) {
  const [time, name, method, amount, status] = row;
  return (
    <div className={GRID} style={highlight ? { background: `linear-gradient(90deg, ${ACCENT}14, #fff)` } : undefined}>
      <span className="font-mono text-[10.5px] text-muted">{time}</span>
      <span className="font-semibold">{name}</span>
      <span className="text-muted">{method}</span>
      <span className="tnum font-semibold">{amount}</span>
      <span>
        <Chip color={STATUS[status]}>{status}</Chip>
      </span>
    </div>
  );
}

function Kpi({ label, children, sub, subColor = '#16a34a' }) {
  return (
    <div className="h-[92px] flex-1 rounded-[18px] bg-mist p-[14px]">
      <Label>{label}</Label>
      <p className="tnum mt-[10px] text-[21px] font-semibold leading-none tracking-[-0.03em]">{children}</p>
      <p className="mt-[8px] text-[10.5px] font-semibold" style={{ color: subColor }}>
        {sub}
      </p>
    </div>
  );
}

function Option({ icon: Icon, label, sub, selectAt }) {
  return (
    <div className="relative flex h-[44px] items-center gap-[10px] rounded-[12px] border border-line px-[11px]">
      {selectAt && <Anim k={pop(selectAt, 7.9, 0)} className="absolute -inset-px rounded-[12px] border-2" style={{ borderColor: ACCENT, background: `${ACCENT}0d` }} />}
      <Icon size={16} strokeWidth={2} className="relative" />
      <span className="relative flex-1">
        <span className="block text-[12px] font-semibold">{label}</span>
        <span className="block text-[9.5px] text-muted">{sub}</span>
      </span>
      <span className="relative size-[14px] rounded-full border-2 border-line">
        {selectAt && <Anim k={pop(selectAt, 7.9, 0)} className="absolute inset-[2px] rounded-full" style={{ background: ACCENT }} />}
      </span>
    </div>
  );
}

function Checkout() {
  return (
    <Anim k={[[0, 'opacity:1'], [7.9, 'opacity:1'], [8.2, 'opacity:0'], [11.6, 'opacity:0'], [11.9, 'opacity:1']]} className="absolute inset-[12px] rounded-[18px] bg-white p-[14px] shadow-[0_18px_40px_-24px_rgba(0,40,30,.35)]">
      <div className="flex items-center gap-[10px]">
        <span className="grid size-[34px] place-items-center rounded-[10px] bg-ink text-[11px] font-bold text-white">UT</span>
        <span className="flex-1">
          <span className="block text-[12.5px] font-semibold">Urban Threads</span>
          <span className="block text-[10px] text-muted">Order #UT-20931</span>
        </span>
        <span className="tnum text-[16px] font-semibold tracking-[-0.02em]">₹2,499</span>
      </div>
      <Label className="mt-[16px]">Pay using</Label>
      <div className="mt-[8px] space-y-[6px]">
        <Option icon={Smartphone} label="UPI" sub="GPay, PhonePe, Paytm, BHIM" selectAt={1.1} />
        <Option icon={CreditCard} label="Cards" sub="Visa, Mastercard, RuPay" />
        <Option icon={Landmark} label="Netbanking" sub="58 banks" />
        <Option icon={Wallet} label="Wallets & EMI" sub="Pay later options" />
      </div>
      <div className="mt-[12px] flex justify-between">
        {[
          ['G', '#4285f4'],
          ['Pe', '#5f259f'],
          ['P', '#00baf2'],
          ['B', '#f97316'],
        ].map(([letter, color]) => (
          <span key={letter} className="grid size-[44px] place-items-center rounded-[13px] bg-mist">
            <span className="grid size-[26px] place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: color }}>
              {letter}
            </span>
          </span>
        ))}
      </div>
      <p className="absolute inset-x-[14px] bottom-[66px] text-center text-[10px] text-muted">Secure checkout · Powered by ScaleOn Pay</p>
      <div className="absolute inset-x-[14px] bottom-[14px]">
        <Swap
          className="w-full"
          items={[
            [0, <span key="a" className="flex h-[42px] w-[215px] items-center justify-center rounded-[12px] bg-ink text-[12.5px] font-semibold text-white">Pay ₹2,499</span>],
            [
              2.3,
              <span key="b" className="flex h-[42px] w-[215px] items-center justify-center gap-[8px] rounded-[12px] bg-ink text-[12.5px] font-semibold text-white">
                <Anim
                  k={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((t) => [t, `transform:rotate(${t * 360}deg)`])}
                  ease="linear"
                  className="size-[13px] rounded-full border-2 border-white/30 border-t-white"
                />
                Processing…
              </span>,
            ],
          ]}
        />
      </div>
      <Anim k={pop(3.2, 7.9, 10)} className="absolute inset-0 flex flex-col items-center justify-center rounded-[18px] bg-white text-center">
        <span className="grid size-[64px] place-items-center rounded-full text-[28px] font-bold text-white" style={{ background: ACCENT }}>
          ✓
        </span>
        <p className="mt-[14px] text-[16px] font-semibold tracking-[-0.02em]">Payment successful</p>
        <p className="tnum mt-[4px] text-[11px] text-muted">₹2,499 · UPI · Ref 4218 7731 0925</p>
        <p className="mt-[16px] rounded-full bg-mist px-[12px] py-[5px] text-[10.5px] font-semibold">Redirecting to Urban Threads…</p>
      </Anim>
    </Anim>
  );
}

function Settlement() {
  const lines = [
    ['Gross collected', '₹6,12,450'],
    ['Gateway fee (1.9%)', '− ₹11,637'],
    ['GST on fee (18%)', '− ₹2,095'],
  ];
  return (
    <Anim k={pop(8.2, 11.3, 16)} className="absolute inset-[12px] rounded-[18px] bg-white p-[16px] shadow-[0_18px_40px_-24px_rgba(0,40,30,.35)]">
      <div className="flex items-center justify-between">
        <Label>Settlement · STL-4821</Label>
        <Chip color="#16a34a">T+1</Chip>
      </div>
      <p className="tnum mt-[12px] text-[28px] font-semibold tracking-[-0.04em]">₹5,98,718</p>
      <p className="mt-[2px] flex items-center gap-[6px] text-[11px] text-muted">
        <Building2 size={12} /> Credited to HDFC Bank ••4821
      </p>
      <div className="mt-[16px] space-y-[9px] rounded-[14px] bg-mist p-[12px]">
        {lines.map(([label, value]) => (
          <div key={label} className="flex justify-between text-[11.5px]">
            <span className="text-muted">{label}</span>
            <span className="tnum font-semibold">{value}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-dashed border-line pt-[9px] text-[12.5px] font-semibold">
          <span>Net settled</span>
          <span className="tnum">₹5,98,718</span>
        </div>
      </div>
      <div className="mt-[18px]">
        <div className="flex justify-between text-[11px]">
          <span className="font-semibold">Auto-reconciliation</span>
          <span className="tnum text-muted">
            <Swap items={[[0, '0 / 1,284'], [8.8, '642 / 1,284'], [9.4, '1,284 / 1,284']]} />
          </span>
        </div>
        <div className="mt-[8px] h-[8px] overflow-hidden rounded-full bg-mist">
          <Anim k={grow(8.5, 1.0, 11.3, 'X')} ease="cubic-bezier(.45,0,.2,1)" className="h-full origin-left rounded-full" style={{ background: ACCENT }} />
        </div>
        <Anim k={pop(9.6, 11.3, 8)} className="mt-[14px] flex items-center gap-[8px] rounded-[12px] px-[12px] py-[10px] text-[11.5px] font-semibold" style={{ background: `${ACCENT}18`, color: '#047857' }}>
          ✓ All 1,284 orders matched
        </Anim>
      </div>
      <div className="absolute inset-x-[16px] bottom-[16px] flex items-center justify-between rounded-[12px] border border-line px-[12px] py-[10px] text-[11px]">
        <span className="text-muted">Next settlement</span>
        <span className="font-semibold">Tomorrow, 10:00 AM</span>
      </div>
    </Anim>
  );
}

export default function Payments() {
  return (
    <Frame bg="linear-gradient(160deg,#ddf7ec 0%,#effbf6 55%,#dcf5ea 100%)" product={product}>
      <Window nav={[LayoutGrid, ArrowLeftRight, Building2, Link2, BarChart3, Settings]} active={1} accent={ACCENT}>
        <Top title="Payments" sub="Urban Threads Pvt. Ltd. · Merchant dashboard">
          <span className="flex h-[38px] items-center gap-[7px] rounded-full px-[14px] text-[11.5px] font-semibold" style={{ background: `${ACCENT}1a`, color: '#047857' }}>
            <span className="size-[7px] rounded-full" style={{ background: ACCENT }} />
            Live mode
          </span>
          <SearchBox placeholder="Search payments…" width={170} />
          <BellButton />
          <UserChip name="Nikhil" initials="N" index={3} />
        </Top>

        <div className="absolute left-[26px] top-[84px] flex w-[494px] gap-[12px]">
          <Kpi label="Collected today" sub="1,284 payments">
            <Swap items={[[0, '₹4,81,190'], [3.4, '₹4,83,689'], [5.2, '₹4,89,688']]} />
          </Kpi>
          <Kpi label="Success rate" sub="+0.4% this week">
            99.2%
          </Kpi>
          <Kpi label="Settled (T+1)" sub="HDFC ••4821" subColor="#6f7180">
            <Swap items={[[0, 'Pending'], [8.6, '₹5,98,718']]} />
          </Kpi>
        </div>

        <div className="absolute left-[26px] top-[188px] h-[164px] w-[494px] rounded-[18px] border border-line p-[16px]">
          <div className="flex items-center justify-between">
            <Label>Volume by hour</Label>
            <span className="text-[10.5px] font-semibold text-[#16a34a]">● Real-time</span>
          </div>
          <div className="mt-[10px]">
            <AreaChart values={[12, 18, 15, 26, 34, 30, 41, 47, 44, 58, 63]} width={462} height={56} color={ACCENT} drawAt={0.3} />
          </div>
          <div className="mt-[12px] flex h-[8px] gap-[3px] overflow-hidden rounded-full">
            {METHODS.map(([name, share, color], i) => (
              <Anim key={name} k={grow(0.5 + i * 0.12, 0.8, 11.3, 'X')} className="h-full origin-left rounded-full" style={{ width: `${share}%`, background: color }} />
            ))}
          </div>
          <div className="mt-[8px] flex gap-[14px] text-[10px] text-muted">
            {METHODS.map(([name, share, color]) => (
              <span key={name} className="flex items-center gap-[5px]">
                <span className="size-[7px] rounded-full" style={{ background: color }} />
                {name} <b className="font-semibold text-ink">{share}%</b>
              </span>
            ))}
          </div>
        </div>

        <div className="absolute left-[26px] top-[364px] h-[228px] w-[494px] overflow-hidden rounded-[18px] border border-line">
          <div className="flex items-center justify-between px-[16px] py-[12px]">
            <p className="text-[13px] font-semibold">Transactions</p>
            <span className="text-[10.5px] text-muted">Auto-refreshing</span>
          </div>
          <div className="relative">
            <Anim k={pop(5.2)} className="absolute inset-x-0 top-0 z-10 bg-white">
              <Row row={['10:44', 'Karan M.', 'Card ••4242', '₹5,999', 'Success']} highlight />
            </Anim>
            <Anim k={steps([[0, 'transform:none'], [5.2, 'transform:translateY(42px)']], 0.55)} className="relative">
              <Anim k={pop(3.4)} className="absolute inset-x-0 top-0 z-10 bg-white">
                <Row row={['10:43', 'Sneha J.', 'UPI', '₹2,499', 'Success']} highlight />
              </Anim>
              <Anim k={steps([[0, 'transform:none'], [3.4, 'transform:translateY(42px)']], 0.55)}>
                {ROWS.map((row) => (
                  <Row key={row[1]} row={row} />
                ))}
              </Anim>
            </Anim>
          </div>
        </div>

        <div className="absolute left-[534px] top-[84px] h-[508px] w-[267px] rounded-[20px] bg-mist">
          <Checkout />
          <Settlement />
        </div>
      </Window>

      <Toast
        at={8.9}
        icon={Building2}
        color={ACCENT}
        title="₹5,98,718 settled to your bank"
        sub="1,284 payments reconciled automatically"
        className="left-[110px] top-[600px]"
      />

      <Cursor
        path={[
          [0.3, 520, 700],
          [1.0, 712, 248],
          [1.6, 712, 248],
          [2.1, 712, 588],
          [2.7, 712, 588],
          [3.8, 640, 520],
          [7.0, 640, 520],
        ]}
        clicks={[
          [1.1, 712, 248],
          [2.2, 712, 588],
        ]}
      />
    </Frame>
  );
}
