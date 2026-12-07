import { Activity, BarChart3, Bean, Code2, Droplet, KeyRound, MessageCircle, Milk, Play, Settings, ShieldCheck, Webhook, Wheat } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import { Anim, BellButton, Callout, Chip, Cursor, Frame, Label, pop, Swap, Toast, Top, UserChip, Window } from '../kit.jsx';

const product = products.find((item) => item.id === 'otp');
const ACCENT = product.accent;

const C = { key: '#c084fc', str: '#86efac', fn: '#7dd3fc', dim: 'rgba(255,255,255,.38)', txt: 'rgba(255,255,255,.88)' };

const CODE = [
  [[C.key, 'import'], [C.txt, ' { Verify } '], [C.key, 'from'], [C.str, " '@scaleon/verify'"], [C.txt, ';']],
  [],
  [[C.key, 'const'], [C.txt, ' verify = '], [C.key, 'new'], [C.fn, ' Verify'], [C.txt, '(process.env.SCALEON_KEY);']],
  [],
  [[C.key, 'await'], [C.txt, ' verify.'], [C.fn, 'send'], [C.txt, '({']],
  [[C.txt, '  to: '], [C.str, "'+91 98765 43210'"], [C.txt, ',']],
  [[C.txt, '  channel: '], [C.str, "'whatsapp'"], [C.txt, ',']],
  [[C.txt, '  fallback: '], [C.str, "'sms'"], [C.txt, ',']],
  [[C.txt, '});']],
];

const RESPONSE = [
  ['"status"', '"sent"'],
  ['"request_id"', '"req_8f2kQ7xA"'],
  ['"channel"', '"whatsapp"'],
  ['"expires_in"', '300'],
];

const LOG = [
  ['10:42:18', '+91 98••• ••210', 'WhatsApp', '1.8 s'],
  ['10:42:16', '+91 99••• ••874', 'WhatsApp', '1.6 s'],
  ['10:42:15', '+91 70••• ••302', 'SMS fallback', '3.9 s'],
  ['10:42:13', '+91 81••• ••645', 'WhatsApp', '2.1 s'],
];

function Editor() {
  return (
    <div className="absolute left-[26px] top-[84px] h-[236px] w-[520px] overflow-hidden rounded-[18px] bg-[#0c0d10] ring-1 ring-white/8">
      <div className="flex h-[44px] items-center justify-between border-b border-white/8 px-[14px]">
        <div className="flex gap-[4px] text-[11px] font-semibold">
          {['Node.js', 'Python', 'cURL'].map((tab, i) => (
            <span key={tab} className={`rounded-[8px] px-[10px] py-[5px] ${i === 0 ? 'bg-white/10 text-white' : 'text-white/40'}`}>
              {tab}
            </span>
          ))}
        </div>
        <span className="flex h-[28px] items-center gap-[6px] rounded-[8px] px-[12px] text-[11px] font-bold text-[#052e16]" style={{ background: ACCENT }}>
          <Play size={11} fill="currentColor" /> Run
        </span>
      </div>
      <div className="relative px-[14px] py-[12px] font-mono text-[11.5px] leading-[19px]">
        <Anim
          k={[[0, 'opacity:0'], [0.95, 'opacity:0'], [1.1, 'opacity:1'], [2.2, 'opacity:1'], [2.8, 'opacity:0']]}
          className="absolute inset-x-0 top-[88px] h-[95px]"
          style={{ background: `${ACCENT}14`, boxShadow: `inset 2px 0 0 ${ACCENT}` }}
        />
        {CODE.map((tokens, i) => (
          <div key={i} className="relative flex whitespace-pre">
            <span className="w-[26px] select-none text-white/20">{i + 1}</span>
            {tokens.map(([color, text], j) => (
              <span key={j} style={{ color }}>
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Response() {
  return (
    <div className="absolute left-[26px] top-[334px] h-[258px] w-[520px] overflow-hidden rounded-[18px] bg-white/[0.04] p-[14px] ring-1 ring-white/8">
      <Anim k={[[0, 'opacity:1'], [7.8, 'opacity:1'], [8.1, 'opacity:0'], [11.6, 'opacity:0'], [11.9, 'opacity:1']]} className="absolute inset-[14px]">
        <div className="flex items-center justify-between">
          <Label className="!text-white/40">Response</Label>
          <Anim k={pop(1.5, 11.3, 0)}>
            <Chip color={ACCENT}>200 OK · 142 ms</Chip>
          </Anim>
        </div>
        <Anim k={pop(1.5, 11.3, 8)} className="mt-[10px] rounded-[12px] bg-[#0c0d10] p-[12px] font-mono text-[11.5px] leading-[19px] text-white/85">
          <div>{'{'}</div>
          {RESPONSE.map(([key, value]) => (
            <div key={key} className="pl-[16px]">
              <span style={{ color: C.fn }}>{key}</span>: <span style={{ color: C.str }}>{value}</span>,
            </div>
          ))}
          <div>{'}'}</div>
        </Anim>
        <Anim k={pop(6.0, 11.3, 8)} className="mt-[8px] flex items-center justify-between rounded-[12px] bg-[#0c0d10] px-[12px] py-[9px] font-mono text-[11px]">
          <span>
            <span style={{ color: C.fn }}>verify.check</span>
            <span className="text-white/60">(req_8f2kQ7xA, </span>
            <span style={{ color: C.str }}>&apos;482913&apos;</span>
            <span className="text-white/60">)</span>
          </span>
          <span style={{ color: ACCENT }}>{'{ valid: true }'}</span>
        </Anim>
      </Anim>

      <Anim k={pop(8.1, 11.3, 12)} className="absolute inset-[14px]">
        <div className="flex items-center justify-between">
          <Label className="!text-white/40">Delivery log · live</Label>
          <span className="text-[10.5px] text-white/50">
            Delivered <b className="text-white">99.4%</b> · avg <b className="text-white">1.9 s</b>
          </span>
        </div>
        <div className="mt-[10px] space-y-[6px]">
          {LOG.map(([time, phone, channel, latency], i) => (
            <Anim
              key={time}
              k={pop(8.3 + i * 0.3, 11.3, 8)}
              className="grid h-[38px] grid-cols-[72px_1fr_110px_52px_76px] items-center rounded-[10px] bg-white/[0.05] px-[12px] text-[11px]"
            >
              <span className="font-mono text-[10px] text-white/40">{time}</span>
              <span className="font-mono text-[10.5px]">{phone}</span>
              <span className={channel === 'WhatsApp' ? 'text-[#86efac]' : 'text-white/60'}>{channel}</span>
              <span className="tnum text-white/60">{latency}</span>
              <span className="justify-self-end">
                <Chip color={ACCENT}>Verified</Chip>
              </span>
            </Anim>
          ))}
        </div>
      </Anim>
    </div>
  );
}

function Phone() {
  const digits = '482913'.split('');
  return (
    <div className="absolute left-[560px] top-[84px] h-[508px] w-[241px] rounded-[34px] bg-[#0f1013] p-[7px] ring-1 ring-white/10">
      <div className="relative h-full overflow-hidden rounded-[28px] bg-[#efeae2]">
        <div className="flex items-center gap-[8px] bg-[#075e54] px-[12px] pb-[10px] pt-[16px] text-white">
          <span className="grid size-[28px] place-items-center rounded-full bg-white text-[10px] font-bold text-[#075e54]">KM</span>
          <span>
            <span className="flex items-center gap-[4px] text-[12px] font-semibold">
              Kirana Mart <ShieldCheck size={11} className="text-[#86efac]" />
            </span>
            <span className="block text-[9px] text-white/70">Business account</span>
          </span>
        </div>
        <div className="px-[10px] pt-[14px]">
          <p className="mx-auto w-fit rounded-[6px] bg-white/70 px-[8px] py-[2px] text-[8.5px] text-[#54656f]">TODAY</p>
          <Anim k={pop(2.8, 11.3, 14)} className="mt-[12px] w-[188px] rounded-[10px] rounded-tl-[2px] bg-white p-[9px] text-[11px] leading-snug text-[#111b21] shadow-sm">
            <span className="font-semibold">482913</span> is your verification code for Kirana Mart. Do not share it. Expires in 5 minutes.
            <span className="mt-[2px] block text-right text-[8.5px] text-[#667781]">10:42</span>
            <span className="mt-[6px] flex h-[28px] items-center justify-center rounded-[7px] border-t border-black/5 text-[11px] font-semibold text-[#027eb5]">
              Copy code
            </span>
          </Anim>
        </div>

        <Anim k={pop(4.9, 11.3, 20)} className="absolute inset-0 bg-white px-[16px] pt-[46px] text-ink">
          <span className="grid size-[44px] place-items-center rounded-[14px] text-white" style={{ background: ACCENT }}>
            <KeyRound size={20} />
          </span>
          <p className="mt-[16px] text-[17px] font-semibold leading-tight tracking-[-0.02em]">Enter the code</p>
          <p className="mt-[4px] text-[10.5px] text-muted">Sent on WhatsApp to +91 98765 43210</p>
          <div className="mt-[18px] flex gap-[5px]">
            {digits.map((digit, i) => (
              <span key={i} className="relative grid h-[40px] flex-1 place-items-center rounded-[10px] bg-mist text-[16px] font-semibold">
                <Anim k={pop(5.2 + i * 0.08, 11.3, 6)}>{digit}</Anim>
              </span>
            ))}
          </div>
          <Swap
            className="mt-[18px] w-full"
            items={[
              [0, <span key="a" className="flex h-[40px] w-[195px] items-center justify-center rounded-[12px] bg-ink text-[12px] font-semibold text-white">Verify</span>],
              [6.0, <span key="b" className="flex h-[40px] w-[195px] items-center justify-center rounded-[12px] text-[12px] font-semibold text-white" style={{ background: '#16a34a' }}>✓ Verified</span>],
            ]}
          />
          <p className="mt-[12px] text-center text-[10px] text-muted">Code autofilled from WhatsApp</p>
        </Anim>
        <Anim k={pop(7.4, 11.3, 20)} className="absolute inset-0 bg-white px-[14px] pt-[40px] text-ink">
          <p className="text-[10.5px] text-muted">Welcome back</p>
          <p className="text-[18px] font-semibold tracking-[-0.02em]">Hi, Rahul</p>
          <div className="mt-[14px] rounded-[16px] p-[14px] text-white" style={{ background: `linear-gradient(135deg, ${ACCENT}, #15803d)` }}>
            <p className="text-[10px] text-white/75">Signed in securely</p>
            <p className="mt-[2px] text-[14px] font-semibold">Free delivery on your first order</p>
          </div>
          <div className="mt-[12px] grid grid-cols-2 gap-[8px]">
            {[
              ['Atta 5 kg', Wheat, '#d97706'],
              ['Toor dal', Bean, '#ca8a04'],
              ['Milk 1 L', Milk, '#2563eb'],
              ['Sunflower oil', Droplet, '#ea580c'],
            ].map(([item, Icon, color]) => (
              <div key={item} className="rounded-[14px] bg-mist p-[8px]">
                <div className="grid h-[54px] place-items-center rounded-[10px]" style={{ background: `${color}1a`, color }}>
                  <Icon size={22} />
                </div>
                <p className="mt-[6px] text-[10px] font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </Anim>
      </div>
    </div>
  );
}

export default function Otp() {
  return (
    <Frame bg="linear-gradient(160deg,#dcfce7 0%,#f0fdf4 55%,#d9f99d55 100%)" product={product}>
      <Window nav={[Code2, KeyRound, MessageCircle, Webhook, Activity, BarChart3, Settings]} active={0} accent={ACCENT} dark>
        <Top title="Verify API" sub="Developer console · Kirana Mart app" dark>
          <span className="flex h-[38px] items-center gap-[7px] rounded-full bg-white/8 px-[14px] text-[11.5px] font-semibold">
            <span className="size-[7px] rounded-full" style={{ background: ACCENT }} />
            Production
          </span>
          <BellButton dark />
          <UserChip name="Dev team" initials="DT" index={3} dark />
        </Top>
        <Editor />
        <Response />
        <Phone />
      </Window>

      <Callout at={3.2} out={4.8} className="left-[548px] top-[452px]">
        Delivered on WhatsApp in 1.8 s
      </Callout>
      <Toast at={6.3} out={8.6} icon={ShieldCheck} color={ACCENT} title="User verified in 6 seconds" sub="WhatsApp first, SMS only as fallback" className="left-[380px] top-[22px]" />

      <Cursor
        path={[
          [0.2, 460, 700],
          [0.8, 610, 151],
          [1.3, 610, 151],
          [2.4, 560, 300],
          [4.1, 781, 321],
          [4.6, 781, 321],
          [5.6, 600, 420],
        ]}
        clicks={[
          [0.95, 610, 151],
          [4.45, 781, 321],
        ]}
      />
    </Frame>
  );
}
