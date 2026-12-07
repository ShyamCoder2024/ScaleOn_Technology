import { BarChart3, Boxes, Home, MessageCircle, Package, Settings, ShoppingBag, Store, Truck } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import bag from '../assets/shop-bag.jpg';
import headphones from '../assets/shop-headphones.jpg';
import mug from '../assets/shop-mug.jpg';
import sneaker from '../assets/shop-sneaker.jpg';
import {
  Anim,
  AreaChart,
  BellButton,
  Callout,
  Chip,
  Cursor,
  Frame,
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

const product = products.find((item) => item.id === 'commerce');
const ACCENT = product.accent;

const STATUS = {
  New: '#7c5cff',
  Packed: '#d97706',
  Shipped: '#2563eb',
  Delivered: '#16a34a',
};

const ROWS = [
  ['#1045', 'Ananya R.', 'Leather tote', '₹2,499', 'UPI', 'Packed'],
  ['#1044', 'Vikram S.', 'Court sneakers', '₹2,899', 'Card', 'Shipped'],
  ['#1043', 'Meera K.', 'Ceramic mug', '₹649', 'UPI', 'Delivered'],
  ['#1042', 'Arjun P.', 'Headphones', '₹3,299', 'UPI', 'Delivered'],
];

const ITEMS = [
  [sneaker, 'Court sneakers', '₹2,899'],
  [bag, 'Leather tote', '₹2,499'],
  [headphones, 'Studio headphones', '₹3,299'],
  [mug, 'Ceramic mug', '₹649'],
];

function Kpi({ label, children, delta }) {
  return (
    <div className="h-[92px] w-[162px] rounded-[18px] bg-mist p-[14px]">
      <Label>{label}</Label>
      <p className="tnum mt-[10px] text-[22px] font-semibold leading-none tracking-[-0.03em]">{children}</p>
      <p className="mt-[8px] text-[10.5px] font-semibold text-[#16a34a]">{delta}</p>
    </div>
  );
}

function StatusChip({ status }) {
  return <Chip color={STATUS[status]}>{status}</Chip>;
}

function OrderRow({ row }) {
  const [id, name, item, price, method, status] = row;
  return (
    <div className="grid h-[42px] grid-cols-[58px_88px_1fr_62px_74px_72px] items-center border-t border-line px-[16px] text-[11.5px]">
      <span className="font-mono text-[10.5px] text-muted">{id}</span>
      <span className="font-semibold">{name}</span>
      <span className="text-muted">{item}</span>
      <span className="tnum font-semibold">{price}</span>
      <span className="text-muted">{method}</span>
      <span className="justify-self-start">
        <StatusChip status={status} />
      </span>
    </div>
  );
}

function Storefront() {
  return (
    <Anim
      k={pop(0.5, 11.3, 30)}
      className="absolute left-[552px] top-[80px] h-[512px] w-[250px] rounded-[34px] bg-[#0f1013] p-[7px] shadow-[0_30px_60px_-24px_rgba(40,20,90,.45)]"
    >
      <div className="relative h-full overflow-hidden rounded-[28px] bg-[#faf9ff]">
        <div className="flex items-center justify-between px-[16px] pt-[16px]">
          <p className="text-[14px] font-semibold tracking-[-0.02em]">Kavya Living</p>
          <span className="relative grid size-[28px] place-items-center rounded-full bg-white shadow-sm">
            <ShoppingBag size={13} strokeWidth={2.2} />
            <span className="absolute -right-[3px] -top-[3px] grid size-[15px] place-items-center rounded-full text-[8.5px] font-bold text-white" style={{ background: ACCENT }}>
              <Swap items={[[0, '2'], [4.3, '3']]} />
            </span>
          </span>
        </div>
        <div
          className="mx-[12px] mt-[12px] rounded-[18px] p-[14px] text-white"
          style={{ background: `linear-gradient(135deg, ${ACCENT}, #b39dff)` }}
        >
          <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/75">Festive edit</p>
          <p className="mt-[5px] text-[15px] font-semibold leading-tight tracking-[-0.02em]">Up to 30% off on new arrivals</p>
          <span className="mt-[9px] inline-block rounded-full bg-white px-[10px] py-[4px] text-[9.5px] font-semibold text-ink">
            Shop now
          </span>
        </div>
        <div className="grid grid-cols-2 gap-[9px] px-[12px] pt-[12px]">
          {ITEMS.map(([src, name, price], i) => (
            <div key={name} className="rounded-[16px] bg-white p-[6px] shadow-[0_4px_14px_-8px_rgba(0,0,0,.2)]">
              <div className="relative overflow-hidden rounded-[12px]">
                <img src={src} alt="" className="aspect-square w-full object-cover" />
                {i === 0 && (
                  <Anim
                    k={pop(9.6)}
                    className="absolute inset-x-[5px] bottom-[5px] rounded-full bg-ink/85 px-[6px] py-[3px] text-center text-[7.5px] font-semibold text-white"
                  >
                    Only 3 left
                  </Anim>
                )}
              </div>
              <p className="mt-[6px] truncate px-[2px] text-[9.5px] font-semibold">{name}</p>
              <p className="tnum px-[2px] pb-[2px] text-[9.5px] text-muted">{price}</p>
            </div>
          ))}
        </div>
        <div className="absolute inset-x-[12px] bottom-[12px] flex gap-[6px]">
          <span className="flex-1 rounded-full bg-ink py-[9px] text-center text-[10px] font-semibold text-white">Add to cart</span>
          <span className="flex items-center gap-[4px] rounded-full bg-[#22c55e] px-[11px] text-[10px] font-semibold text-white">
            <MessageCircle size={11} strokeWidth={2.4} />
            Buy
          </span>
        </div>
      </div>
    </Anim>
  );
}

export default function Commerce() {
  return (
    <Frame bg="linear-gradient(160deg,#ece7ff 0%,#f4f1ff 55%,#e6ecff 100%)" product={product}>
      <Window nav={[Home, Store, Package, Boxes, Truck, BarChart3, Settings]} active={0} accent={ACCENT}>
        <Top title="Store overview" sub="Kavya Living · kavyaliving.store">
          <SearchBox placeholder="Search orders…" width={168} />
          <span
            className="flex h-[38px] items-center gap-[7px] rounded-full px-[16px] text-[12px] font-semibold text-white"
            style={{ background: ACCENT }}
          >
            <Store size={14} strokeWidth={2.2} />
            Publish store
          </span>
          <BellButton />
          <UserChip name="Kavya S." initials="KS" index={4} />
        </Top>

        <div className="absolute left-[26px] top-[84px] flex gap-[12px]">
          <Kpi label="Sales today" delta="+18% vs yesterday">
            <Swap items={[[0, '₹1,24,560'], [4.8, '₹1,27,059'], [6.1, '₹1,30,358']]} />
          </Kpi>
          <Kpi label="Orders" delta="+24 this hour">
            <Swap items={[[0, '186'], [4.8, '187'], [6.1, '188']]} />
          </Kpi>
          <Kpi label="Conversion" delta="+0.6 pts">
            3.8%
          </Kpi>
        </div>

        <div className="absolute left-[26px] top-[188px] h-[166px] w-[510px] rounded-[18px] border border-line p-[16px]">
          <div className="flex items-center justify-between">
            <div>
              <Label>Revenue · last 7 days</Label>
              <p className="tnum mt-[6px] text-[19px] font-semibold tracking-[-0.03em]">₹7,84,210</p>
            </div>
            <div className="flex gap-[6px] text-[10.5px] font-semibold">
              {['Day', 'Week', 'Month'].map((range) => (
                <span
                  key={range}
                  className={`rounded-full px-[10px] py-[4px] ${range === 'Week' ? 'bg-ink text-white' : 'bg-mist text-muted'}`}
                >
                  {range}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-[10px]">
            <AreaChart values={[42, 50, 46, 61, 58, 72, 69, 84, 80, 94]} width={476} height={70} color={ACCENT} drawAt={0.3} />
          </div>
        </div>

        <div className="absolute left-[26px] top-[366px] h-[226px] w-[510px] overflow-hidden rounded-[18px] border border-line">
          <div className="flex items-center justify-between px-[16px] py-[12px]">
            <p className="text-[13px] font-semibold">Recent orders</p>
            <span className="flex items-center gap-[5px] text-[10.5px] font-semibold text-[#16a34a]">
              <span className="size-[6px] rounded-full bg-[#16a34a]" />
              Live
            </span>
          </div>
          <div className="relative">
            <Anim
              k={pop(4.6)}
              className="absolute inset-x-0 top-0 z-10"
              style={{ background: 'linear-gradient(90deg,#f5f2ff,#fff)' }}
            >
              <div className="grid h-[42px] grid-cols-[58px_88px_1fr_62px_74px_72px] items-center border-t border-line px-[16px] text-[11.5px]">
                <span className="font-mono text-[10.5px] text-muted">#1046</span>
                <span className="font-semibold">Rohit M.</span>
                <span className="text-muted">Headphones</span>
                <span className="tnum font-semibold">₹3,299</span>
                <span className="font-semibold text-[#16a34a]">WhatsApp</span>
                <span>
                  <Swap
                    items={[
                      [0, <StatusChip key="n" status="New" />],
                      [8.3, <StatusChip key="p" status="Packed" />],
                      [9.4, <StatusChip key="s" status="Shipped" />],
                    ]}
                  />
                </span>
              </div>
            </Anim>
            <Anim k={steps([[0, 'transform:none'], [4.6, 'transform:translateY(42px)']], 0.55)}>
              {ROWS.map((row) => (
                <OrderRow key={row[0]} row={row} />
              ))}
            </Anim>
          </div>
        </div>

        <Storefront />
      </Window>

      <Toast at={1.9} out={3.6} icon={Store} color={ACCENT} title="Your store is live" sub="kavyaliving.store" className="left-[560px] top-[104px]" />
      <Toast
        at={4.3}
        out={7.9}
        icon={MessageCircle}
        color="#16a34a"
        title="New order · ₹3,299"
        sub="Rohit M. ordered on WhatsApp"
        className="left-[738px] top-[226px]"
      />
      <Toast at={5.7} out={7.9} icon={ShoppingBag} color={ACCENT} title="New order · ₹2,499" sub="Paid via UPI" className="left-[756px] top-[298px]" />
      <Toast at={9.9} icon={Package} color="#d97706" title="Reorder raised · 24 pairs" sub="Court sneakers · low stock" className="left-[740px] top-[262px]" />
      <Callout at={8.8} className="left-[150px] top-[622px]">
        GST invoice sent to Rohit on WhatsApp
      </Callout>

      <Cursor
        path={[
          [0.2, 860, 640],
          [1.3, 660, 88],
          [1.9, 660, 88],
          [3.2, 520, 300],
          [7.4, 520, 300],
          [8.1, 556, 470],
          [9.8, 556, 470],
          [11, 700, 560],
        ]}
        clicks={[[1.5, 660, 88], [8.2, 556, 470]]}
      />
    </Frame>
  );
}
