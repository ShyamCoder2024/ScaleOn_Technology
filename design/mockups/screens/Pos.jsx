import { BarChart3, ChefHat, ClipboardList, IndianRupee, LayoutGrid, Plus, Settings, Users, UtensilsCrossed } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import biryani from '../assets/pos-biryani.jpg';
import coffee from '../assets/pos-coffee.jpg';
import dosa from '../assets/pos-dosa.jpg';
import paneer from '../assets/pos-paneer.jpg';
import {
  Anim,
  BellButton,
  Chip,
  Cursor,
  fade,
  Frame,
  Label,
  pop,
  QrCode,
  SearchBox,
  steps,
  Swap,
  Toast,
  Top,
  UserChip,
  Window,
} from '../kit.jsx';

const product = products.find((item) => item.id === 'pos');
const ACCENT = product.accent;

const MENU = [
  [paneer, 'Paneer tikka', 280, 1.9],
  [dosa, 'Masala dosa', 140, 2.4],
  [coffee, 'Cold coffee', 160, 3.4],
  [biryani, 'Veg biryani', 320, 2.9],
];

const FREE = 'background:#f4f5f7;color:#6f7180';
const BUSY = `background:${ACCENT}1f;color:#c2410c`;
const PAID = 'background:#16a34a1f;color:#15803d';

const TABLES = [
  ['T1', 'busy', '32m'],
  ['T2', 'free'],
  ['T3', 'bill', 'Bill'],
  ['T4', 'live'],
  ['T5', 'busy', '18m'],
  ['T6', 'free'],
  ['T7', 'busy', '51m'],
  ['T8', 'free'],
  ['T9', 'busy', '9m'],
  ['T10', 'free'],
  ['T11', 'busy', '24m'],
  ['T12', 'free'],
];

function Table({ table }) {
  const [name, state, meta] = table;
  const base = 'flex h-[62px] flex-col justify-between rounded-[14px] p-[9px] text-[11px] font-semibold';
  if (state === 'live') {
    return (
      <Anim
        k={steps([[0, FREE], [1.1, BUSY], [10.0, PAID]], 0.35)}
        className={`${base} relative`}
      >
        <Anim k={fade(0.9, 10.6)} className="absolute -inset-[3px] rounded-[16px] border-2" style={{ borderColor: ACCENT }} />
        <span>{name}</span>
        <span className="text-[9.5px] font-medium">
          <Swap items={[[0, 'Free'], [1.1, '3 guests'], [10.0, 'Paid ✓']]} />
        </span>
      </Anim>
    );
  }
  const style = { free: FREE, busy: BUSY, bill: PAID }[state];
  const css = Object.fromEntries(style.split(';').map((rule) => rule.split(':')));
  return (
    <div className={base} style={css}>
      <span>{name}</span>
      <span className="text-[9.5px] font-medium">{meta ?? 'Free'}</span>
    </div>
  );
}

function TicketItem({ src, name, price, at }) {
  return (
    <Anim k={pop(at, 11.3, 10)} className="flex items-center gap-[10px] py-[5px]">
      <img src={src} alt="" className="size-[38px] rounded-[11px] object-cover" />
      <span className="flex-1">
        <span className="block text-[12px] font-semibold">{name}</span>
        <span className="block text-[10.5px] text-muted">Qty 1</span>
      </span>
      <span className="tnum text-[12px] font-semibold">₹{price}</span>
    </Anim>
  );
}

function Line({ label, value, strong }) {
  return (
    <div className={`flex justify-between ${strong ? 'text-[14px] font-semibold' : 'text-[11.5px] text-muted'}`}>
      <span>{label}</span>
      <span className="tnum">{value}</span>
    </div>
  );
}

function KitchenDisplay() {
  return (
    <Anim
      k={pop(4.7, 7.9, 18)}
      className="absolute left-[22px] top-[400px] z-40 w-[262px] rounded-[20px] bg-[#16171b] p-[16px] text-white shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/10"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-[8px] text-[12.5px] font-semibold">
          <span className="grid size-[28px] place-items-center rounded-[9px]" style={{ background: `${ACCENT}33`, color: ACCENT }}>
            <ChefHat size={15} strokeWidth={2.2} />
          </span>
          Kitchen · KOT #218
        </span>
        <Swap
          items={[
            [0, <Chip key="p" color="#fbbf24">Preparing</Chip>],
            [6.6, <Chip key="r" color="#4ade80">Ready</Chip>],
          ]}
        />
      </div>
      <p className="mt-[10px] font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/40">Table T4 · Dine-in</p>
      <div className="mt-[8px] space-y-[6px] text-[12px]">
        {MENU.map(([, name], i) => (
          <div key={name} className="flex items-center justify-between">
            <span>1 × {name}</span>
            <Anim
              k={fade(5.4 + i * 0.35, 7.9)}
              className="grid size-[16px] place-items-center rounded-full bg-[#4ade80] text-[9px] font-bold text-[#0a0a0b]"
            >
              ✓
            </Anim>
          </div>
        ))}
      </div>
    </Anim>
  );
}

export default function Pos() {
  const ticketItems = [...MENU].sort((a, b) => a[3] - b[3]);
  return (
    <Frame bg="linear-gradient(160deg,#fff1e6 0%,#fff7f0 55%,#ffeede 100%)" product={product}>
      <Window nav={[LayoutGrid, ClipboardList, UtensilsCrossed, Users, IndianRupee, BarChart3, Settings]} active={0} accent={ACCENT}>
        <Top title="Tables & orders" sub="Spice Route Café · Koramangala">
          <span className="flex h-[38px] items-center gap-[2px] rounded-full bg-mist p-[4px] text-[11.5px] font-semibold">
            <span className="rounded-full bg-white px-[12px] py-[7px] shadow-sm">Dine-in</span>
            <span className="px-[12px] text-muted">Takeaway</span>
            <span className="px-[12px] text-muted">Delivery</span>
          </span>
          <SearchBox placeholder="Search menu…" width={150} />
          <BellButton />
          <UserChip name="Rahul" initials="R" index={5} />
        </Top>

        <div className="absolute left-[26px] top-[84px] h-[336px] w-[256px] rounded-[18px] border border-line p-[14px]">
          <div className="flex items-center justify-between">
            <Label>Ground floor</Label>
            <span className="flex gap-[8px] text-[9.5px] text-muted">
              <span className="flex items-center gap-[4px]">
                <span className="size-[6px] rounded-full" style={{ background: ACCENT }} />
                Busy
              </span>
              <span className="flex items-center gap-[4px]">
                <span className="size-[6px] rounded-full bg-[#16a34a]" />
                Billing
              </span>
            </span>
          </div>
          <div className="mt-[24px] grid grid-cols-3 gap-[10px]">
            {TABLES.map((table) => (
              <Table key={table[0]} table={table} />
            ))}
          </div>
        </div>

        <div className="absolute left-[26px] top-[432px] grid h-[160px] w-[256px] grid-cols-2 gap-[10px]">
          <div className="rounded-[18px] bg-mist p-[14px]">
            <Label>Today</Label>
            <p className="tnum mt-[10px] text-[20px] font-semibold tracking-[-0.03em]">
              <Swap items={[[0, '₹38,420'], [10.0, '₹39,365']]} />
            </p>
            <p className="mt-[6px] text-[10.5px] font-semibold text-[#16a34a]">+12% vs last Mon</p>
          </div>
          <div className="rounded-[18px] bg-mist p-[14px]">
            <Label>Occupied</Label>
            <p className="tnum mt-[10px] text-[20px] font-semibold tracking-[-0.03em]">
              <Swap items={[[0, '6/12'], [1.1, '7/12'], [10.0, '6/12']]} />
            </p>
            <p className="mt-[6px] text-[10.5px] text-muted">Avg. 38 min</p>
          </div>
        </div>

        <div className="absolute left-[296px] top-[84px] h-[508px] w-[250px] rounded-[18px] border border-line p-[12px]">
          <div className="flex gap-[6px] text-[10.5px] font-semibold">
            {['All', 'Starters', 'Mains', 'Drinks'].map((category, i) => (
              <span key={category} className={`rounded-full px-[10px] py-[5px] ${i === 0 ? 'bg-ink text-white' : 'bg-mist text-muted'}`}>
                {category}
              </span>
            ))}
          </div>
          <p className="mt-[14px] px-[2px] text-[13px] font-semibold">Bestsellers</p>
          <div className="mt-[10px] grid grid-cols-2 gap-[8px]">
            {MENU.map(([src, name, price]) => (
              <div key={name} className="relative h-[196px] rounded-[16px] bg-mist p-[6px]">
                <img src={src} alt="" className="h-[108px] w-full rounded-[12px] object-cover" />
                <p className="mt-[9px] px-[4px] text-[12px] font-semibold leading-tight">{name}</p>
                <p className="tnum mt-[3px] px-[4px] text-[11px] text-muted">₹{price}</p>
                <span
                  className="absolute bottom-[10px] right-[10px] grid size-[26px] place-items-center rounded-full text-white"
                  style={{ background: ACCENT }}
                >
                  <Plus size={14} strokeWidth={2.6} />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute left-[560px] top-[84px] h-[508px] w-[241px] overflow-hidden rounded-[18px] bg-mist p-[14px]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[15px] font-semibold tracking-[-0.02em]">Table T4</p>
              <p className="text-[10.5px] text-muted">Order #218 · 3 guests</p>
            </div>
            <Avatar3 />
          </div>
          <div className="relative mt-[10px] h-[200px] rounded-[14px] bg-white px-[12px] py-[4px]">
            <Anim k={[[0, 'opacity:1'], [1.8, 'opacity:1'], [2.1, 'opacity:0'], [11.6, 'opacity:0'], [11.9, 'opacity:1']]} className="absolute inset-0 grid place-items-center text-[11px] text-muted">
              Tap items to add
            </Anim>
            {ticketItems.map(([src, name, price, at]) => (
              <TicketItem key={name} src={src} name={name} price={price} at={at + 0.1} />
            ))}
          </div>

          <Anim k={[[0, 'opacity:1'], [8.1, 'opacity:1'], [8.4, 'opacity:0'], [11.6, 'opacity:0'], [11.9, 'opacity:1']]} className="absolute inset-x-[14px] bottom-[14px]">
            <div className="space-y-[7px] rounded-[14px] bg-white p-[12px]">
              <Line label="Items" value={<Swap items={[[0, '0'], [2.0, '1'], [2.5, '2'], [3.0, '3'], [3.5, '4']]} />} />
              <Line
                strong
                label="Subtotal"
                value={<Swap items={[[0, '₹0'], [2.0, '₹280'], [2.5, '₹420'], [3.0, '₹740'], [3.5, '₹900']]} />}
              />
            </div>
            <Swap
              className="mt-[10px] w-full"
              items={[
                [
                  0,
                  <span key="send" className="flex h-[44px] w-[213px] items-center justify-center gap-[8px] rounded-[14px] bg-ink text-[12.5px] font-semibold text-white">
                    <ChefHat size={15} strokeWidth={2.2} />
                    Send KOT to kitchen
                  </span>,
                ],
                [
                  4.5,
                  <span key="sent" className="flex h-[44px] w-[213px] items-center justify-center gap-[8px] rounded-[14px] bg-[#16a34a] text-[12.5px] font-semibold text-white">
                    ✓ KOT sent · 12 min
                  </span>,
                ],
              ]}
            />
          </Anim>

          <Anim k={pop(8.3, 11.3, 16)} className="absolute inset-x-[14px] bottom-[14px] rounded-[14px] bg-white p-[12px]">
            <div className="space-y-[6px]">
              <Line label="Subtotal" value="₹900.00" />
              <Line label="CGST 2.5%" value="₹22.50" />
              <Line label="SGST 2.5%" value="₹22.50" />
              <div className="border-t border-dashed border-line pt-[7px]">
                <Line strong label="Total" value="₹945" />
              </div>
            </div>
            <div className="mt-[10px] flex items-center gap-[12px] rounded-[12px] bg-mist p-[8px]">
              <span className="relative rounded-[8px] bg-white p-[5px]">
                <QrCode size={66} seed={21} />
                <Anim k={pop(9.6, 11.3, 0)} className="absolute inset-0 grid place-items-center rounded-[8px] bg-[#16a34a] text-white">
                  <span className="text-center text-[11px] font-bold leading-tight">
                    ✓<br />
                    Paid
                  </span>
                </Anim>
              </span>
              <span className="text-[11px] leading-snug">
                <span className="block font-semibold">Scan to pay</span>
                <span className="block text-muted">Any UPI app</span>
              </span>
            </div>
          </Anim>
        </div>
      </Window>

      <KitchenDisplay />
      <Toast
        at={9.8}
        icon={IndianRupee}
        color="#16a34a"
        title="₹945 received · UPI"
        sub="T4 settled · GST bill on WhatsApp"
        className="left-[706px] top-[22px]"
      />

      <Cursor
        path={[
          [0.2, 520, 700],
          [0.85, 185, 286],
          [1.5, 185, 286],
          [1.8, 504, 380],
          [2.3, 621, 380],
          [2.8, 621, 586],
          [3.3, 504, 586],
          [4.1, 790, 598],
          [4.5, 790, 598],
          [5.6, 720, 470],
          [7.6, 720, 470],
        ]}
        clicks={[
          [1.0, 185, 286],
          [1.9, 504, 380],
          [2.4, 621, 380],
          [2.9, 621, 586],
          [3.4, 504, 586],
          [4.3, 790, 598],
        ]}
      />
    </Frame>
  );
}

function Avatar3() {
  return (
    <span className="flex -space-x-[8px]">
      {['#fde68a', '#bfdbfe', '#fecdd3'].map((color) => (
        <span key={color} className="size-[24px] rounded-full ring-2 ring-mist" style={{ background: color }} />
      ))}
    </span>
  );
}
