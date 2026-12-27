import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Dices, Pause, Play, RotateCcw } from 'lucide-react';
import {
  bitsToSigned,
  bitsToUnsigned,
  computeChmod,
  contrastRatio,
  estimatePasswordEntropy,
  evaluateWcag,
  formatHexByte,
  generateSortFrames,
  printableAsciiLabel,
  theoreticalTwoDiceProbability,
  type FilePermissionMatrix,
  type LabKind,
  type SortAlgorithmId,
} from '../utils/academy';

function BinaryLogicLab() {
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]);
  const unsigned = bitsToUnsigned(bits);
  const signed = bitsToSigned(bits);
  const weights = [128, 64, 32, 16, 8, 4, 2, 1];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-[#585B60]">
          Toggle any of the 8 switches to inspect live decimal, signed, hex, and ASCII values.
        </p>
        <div className="flex items-center gap-3 text-[12px]">
          <button
            type="button"
            onClick={() => setBits([0, 1, 0, 0, 0, 0, 0, 1])}
            className="underline decoration-[#C9C6BC] underline-offset-4 text-[#585B60] hover:text-[#141517]"
          >
            Preset: &lsquo;A&rsquo;
          </button>
          <button
            type="button"
            onClick={() => setBits([1, 1, 1, 1, 1, 1, 1, 1])}
            className="underline decoration-[#C9C6BC] underline-offset-4 text-[#585B60] hover:text-[#141517]"
          >
            All 1s
          </button>
          <button
            type="button"
            onClick={() => setBits([0, 0, 0, 0, 0, 0, 0, 0])}
            className="underline decoration-[#C9C6BC] underline-offset-4 text-[#585B60] hover:text-[#141517]"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {bits.map((bit, idx) => (
          <button
            key={idx}
            type="button"
            aria-pressed={bit === 1}
            aria-label={`Bit ${7 - idx}, weight ${weights[idx]}, currently ${bit}`}
            onClick={() => setBits((prev) => prev.map((b, i) => (i === idx ? (b ? 0 : 1) : b)))}
            className={`py-3 rounded-md border flex flex-col items-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#1E4D3B] ${
              bit === 1
                ? 'bg-[#1E4D3B] border-[#1E4D3B] text-white'
                : 'bg-[#F9F8F5] border-[#DDDAD1] text-[#141517] hover:border-[#1E4D3B]/60'
            }`}
          >
            <span className="text-[20px] font-mono font-medium tabular-nums">{bit}</span>
            <span className={`text-[10.5px] font-mono tabular-nums ${bit === 1 ? 'text-white/80' : 'text-[#787B80]'}`}>
              {idx === 0 ? '−128/128' : weights[idx]}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E9E7E0]">
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Unsigned</span>
          <span className="text-[22px] font-mono font-medium tabular-nums text-[#141517]">{unsigned}</span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Signed (2&rsquo;s comp)</span>
          <span className="text-[22px] font-mono font-medium tabular-nums text-[#141517]">{signed}</span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Hexadecimal</span>
          <span className="text-[22px] font-mono font-medium tabular-nums text-[#1E4D3B]">
            {formatHexByte(unsigned)}
          </span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">ASCII Character</span>
          <span className="text-[18px] font-mono font-medium text-[#141517]">
            {printableAsciiLabel(unsigned)}
          </span>
        </div>
      </div>
    </div>
  );
}

const DEFAULT_DATASET = [42, 18, 67, 25, 53, 12, 34];

function SortingStepperLab() {
  const [algorithm, setAlgorithm] = useState<SortAlgorithmId>('bubble');
  const [dataset, setDataset] = useState<number[]>(DEFAULT_DATASET);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const frames = useMemo(() => generateSortFrames(dataset, algorithm), [dataset, algorithm]);
  const safeStep = Math.min(stepIdx, frames.length - 1);
  const frame = frames[safeStep];

  React.useEffect(() => {
    if (!isPlaying) return;
    if (safeStep >= frames.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIdx((i) => i + 1), 240);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStep, frames.length]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Sorting algorithm" className="inline-flex p-0.5 bg-[#ECEAE2] rounded-md">
          {(['bubble', 'selection', 'insertion'] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={algorithm === id}
              onClick={() => {
                setAlgorithm(id);
                setIsPlaying(false);
                setStepIdx(0);
              }}
              className={`px-3 py-1.5 text-[12px] font-medium capitalize rounded-[5px] transition-colors ${
                algorithm === id ? 'bg-white text-[#141517] shadow-xs' : 'text-[#585B60] hover:text-[#141517]'
              }`}
            >
              {id}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous step"
            disabled={safeStep === 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((i) => Math.max(0, i - 1));
            }}
            className="h-8 w-8 inline-flex items-center justify-center rounded-md border border-[#DCD9D0] bg-white hover:border-[#141517] disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (safeStep >= frames.length - 1) setStepIdx(0);
              setIsPlaying((v) => !v);
            }}
            className="h-8 px-3 inline-flex items-center gap-1.5 rounded-md bg-[#1E4D3B] text-white text-[12px] font-medium hover:bg-[#163A2C]"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            aria-label="Next step"
            disabled={safeStep >= frames.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((i) => Math.min(frames.length - 1, i + 1));
            }}
            className="h-8 w-8 inline-flex items-center justify-center rounded-md border border-[#DCD9D0] bg-white hover:border-[#141517] disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
              setDataset([...DEFAULT_DATASET].sort(() => Math.random() - 0.5));
            }}
            className="h-8 px-2.5 inline-flex items-center gap-1 rounded-md border border-[#DCD9D0] bg-white text-[12px] text-[#585B60] hover:text-[#141517]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Shuffle
          </button>
        </div>
      </div>

      <div className="h-[190px] bg-[#F9F8F5] border border-[#E6E4DC] rounded-md px-4 pt-6 pb-3 flex items-end gap-2 sm:gap-3">
        {frame.array.map((value, idx) => {
          const isComparing = frame.comparing?.includes(idx) ?? false;
          const isSorted = frame.sortedIndices.includes(idx);
          const barColor = isComparing
            ? frame.swapped
              ? 'bg-[#B45309]'
              : 'bg-[#1D4ED8]'
            : isSorted
              ? 'bg-[#1E4D3B]'
              : 'bg-[#8F9398]';
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <span className="text-[11px] font-mono tabular-nums text-[#585B60]">{value}</span>
              <div
                style={{ height: `${Math.round((value / 72) * 100)}%` }}
                className={`w-full rounded-t-[3px] transition-all duration-200 ${barColor}`}
              />
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
        <p className="text-[#46494E]">{frame.note}</p>
        <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#585B60]">
          <span>
            Step {safeStep + 1}/{frames.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>Comparisons: {frame.comparisons}</span>
          <span aria-hidden="true">·</span>
          <span>Swaps: {frame.swaps}</span>
        </div>
      </div>
    </div>
  );
}

function ContrastLab() {
  const [fg, setFg] = useState('#141517');
  const [bg, setBg] = useState('#F5F4F0');
  const ratio = contrastRatio(fg, bg);
  const verdict = evaluateWcag(ratio);

  const presets = [
    { label: 'Pine on Paper', fg: '#1E4D3B', bg: '#FFFFFF' },
    { label: 'Slate on Desk', fg: '#141517', bg: '#F5F4F0' },
    { label: 'Low Contrast', fg: '#9C9CA3', bg: '#EAE8E2' },
    { label: 'Dark Mode', fg: '#F3F4F6', bg: '#111827' },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex items-center justify-between p-3 bg-[#F9F8F5] border border-[#E6E4DC] rounded-md">
          <span className="text-[12.5px] font-medium text-[#141517]">Foreground text</span>
          <span className="flex items-center gap-2">
            <span className="font-mono text-[12px] text-[#585B60]">{fg.toUpperCase()}</span>
            <input
              type="color"
              value={fg}
              onChange={(e) => setFg(e.target.value)}
              className="w-8 h-8 rounded border border-[#D2CFC6] cursor-pointer"
            />
          </span>
        </label>
        <label className="flex items-center justify-between p-3 bg-[#F9F8F5] border border-[#E6E4DC] rounded-md">
          <span className="text-[12.5px] font-medium text-[#141517]">Background surface</span>
          <span className="flex items-center gap-2">
            <span className="font-mono text-[12px] text-[#585B60]">{bg.toUpperCase()}</span>
            <input
              type="color"
              value={bg}
              onChange={(e) => setBg(e.target.value)}
              className="w-8 h-8 rounded border border-[#D2CFC6] cursor-pointer"
            />
          </span>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#585B60]">
        <span className="text-[#787B80]">Pairs:</span>
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setFg(p.fg);
              setBg(p.bg);
            }}
            className="underline decoration-[#C9C6BC] underline-offset-4 hover:text-[#141517]"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div
        style={{ backgroundColor: bg, color: fg }}
        className="p-6 rounded-md border border-[#E2E0D9] space-y-2 transition-colors"
      >
        <p className="text-[24px] font-semibold tracking-[-0.02em]" style={{ fontFamily: 'var(--font-display)' }}>
          Legible typography is structural clarity.
        </p>
        <p className="text-[14.5px] leading-relaxed max-w-[60ch]">
          Measure luminance ratios directly rather than guessing brightness. Body prose stays comfortable for long reading sessions at 4.5:1 or higher.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-[#E9E7E0]">
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Contrast ratio</span>
          <span className="text-[22px] font-mono font-medium tabular-nums text-[#141517]">
            {ratio.toFixed(2)} : 1
          </span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Overall grade</span>
          <span className={`text-[18px] font-semibold ${verdict.grade === 'Fail' ? 'text-[#B91C1C]' : 'text-[#1E4D3B]'}`}>
            {verdict.grade}
          </span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Normal text (4.5:1)</span>
          <span className="text-[14px] font-medium text-[#141517]">
            {verdict.aaNormal ? 'Pass' : 'Below minimum'}
          </span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Large text (3.0:1)</span>
          <span className="text-[14px] font-medium text-[#141517]">
            {verdict.aaLarge ? 'Pass' : 'Below minimum'}
          </span>
        </div>
      </div>
    </div>
  );
}

function ProbabilitySimLab() {
  const [counts, setCounts] = useState<number[]>(() => Array(13).fill(0));
  const [totalRolls, setTotalRolls] = useState(0);

  const rollMany = (n: number) => {
    setCounts((prev) => {
      const next = [...prev];
      for (let i = 0; i < n; i += 1) {
        const d1 = 1 + Math.floor(Math.random() * 6);
        const d2 = 1 + Math.floor(Math.random() * 6);
        next[d1 + d2] += 1;
      }
      return next;
    });
    setTotalRolls((t) => t + n);
  };

  const sums = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const maxPct = 0.24;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {[10, 100, 1000].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => rollMany(n)}
              className="h-8 px-3 inline-flex items-center gap-1.5 rounded-md bg-[#1E4D3B] text-white text-[12px] font-medium hover:bg-[#163A2C]"
            >
              <Dices className="w-3.5 h-3.5" />
              Roll +{n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setCounts(Array(13).fill(0));
              setTotalRolls(0);
            }}
            className="h-8 px-2.5 rounded-md border border-[#DCD9D0] bg-white text-[12px] text-[#585B60] hover:text-[#141517]"
          >
            Reset
          </button>
        </div>
        <span className="font-mono text-[12px] tabular-nums text-[#585B60]">
          Total trials: {totalRolls.toLocaleString()}
        </span>
      </div>

      <div className="h-[200px] bg-[#F9F8F5] border border-[#E6E4DC] rounded-md px-3 sm:px-5 pt-5 pb-3 flex items-end gap-1.5 sm:gap-2.5">
        {sums.map((sum) => {
          const observedPct = totalRolls === 0 ? 0 : counts[sum] / totalRolls;
          const theoryPct = theoreticalTwoDiceProbability(sum);
          const obsHeight = Math.min(100, Math.round((observedPct / maxPct) * 100));
          const theoryBottom = Math.min(100, Math.round((theoryPct / maxPct) * 100));
          return (
            <div key={sum} className="flex-1 h-full flex flex-col items-center justify-end gap-1">
              <div className="relative w-full h-full flex items-end">
                <div
                  style={{ height: `${obsHeight}%` }}
                  className="w-full bg-[#1E4D3B]/85 rounded-t-[2px] transition-all duration-200"
                />
                <div
                  aria-hidden="true"
                  style={{ bottom: `${theoryBottom}%` }}
                  className="absolute inset-x-0 h-[2px] bg-[#9A6518]"
                />
              </div>
              <span className="font-mono text-[11px] tabular-nums text-[#585B60]">{sum}</span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#585B60]">
        <span>Solid pine bars: observed frequency · Amber tick: exact probability</span>
        <span className="font-mono tabular-nums">
          Sum 7 observed: {totalRolls > 0 ? `${((counts[7] / totalRolls) * 100).toFixed(1)}%` : '—'} (theory 16.7%)
        </span>
      </div>
    </div>
  );
}

function PermissionsLab() {
  const [matrix, setMatrix] = useState<FilePermissionMatrix>({
    isDirectory: true,
    owner: { read: true, write: true, execute: true },
    group: { read: true, write: false, execute: true },
    other: { read: true, write: false, execute: true },
  });

  const computed = computeChmod(matrix);
  const roles: Array<{ key: 'owner' | 'group' | 'other'; label: string }> = [
    { key: 'owner', label: 'Owner' },
    { key: 'group', label: 'Group' },
    { key: 'other', label: 'Others' },
  ];
  const flags: Array<{ key: 'read' | 'write' | 'execute'; label: string; weight: number }> = [
    { key: 'read', label: 'Read', weight: 4 },
    { key: 'write', label: 'Write', weight: 2 },
    { key: 'execute', label: 'Execute', weight: 1 },
  ];

  const toggle = (role: 'owner' | 'group' | 'other', flag: 'read' | 'write' | 'execute') => {
    setMatrix((prev) => ({
      ...prev,
      [role]: { ...prev[role], [flag]: !prev[role][flag] },
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="inline-flex items-center gap-2 text-[13px] text-[#141517]">
          <input
            type="checkbox"
            checked={matrix.isDirectory}
            onChange={(e) => setMatrix((p) => ({ ...p, isDirectory: e.target.checked }))}
            className="accent-[#1E4D3B]"
          />
          Target is a directory (adds leading <code>d</code>)
        </label>
        <div className="flex items-center gap-3 text-[12px]">
          <button
            type="button"
            onClick={() =>
              setMatrix({
                isDirectory: false,
                owner: { read: true, write: true, execute: false },
                group: { read: true, write: false, execute: false },
                other: { read: true, write: false, execute: false },
              })
            }
            className="underline decoration-[#C9C6BC] underline-offset-4 text-[#585B60] hover:text-[#141517]"
          >
            Preset: 644 file
          </button>
          <button
            type="button"
            onClick={() =>
              setMatrix({
                isDirectory: true,
                owner: { read: true, write: true, execute: true },
                group: { read: true, write: false, execute: true },
                other: { read: true, write: false, execute: true },
              })
            }
            className="underline decoration-[#C9C6BC] underline-offset-4 text-[#585B60] hover:text-[#141517]"
          >
            Preset: 755 dir
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-[13px] border-collapse">
          <thead>
            <tr className="border-b border-[#E2E0D9] text-left text-[#787B80]">
              <th className="py-2 pr-4 font-medium">Scope</th>
              {flags.map((f) => (
                <th key={f.key} className="py-2 px-3 font-medium">
                  {f.label} ({f.weight})
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEECE5]">
            {roles.map((r) => (
              <tr key={r.key}>
                <td className="py-2.5 pr-4 font-medium text-[#141517]">{r.label}</td>
                {flags.map((f) => {
                  const active = matrix[r.key][f.key];
                  return (
                    <td key={f.key} className="py-2 px-3">
                      <button
                        type="button"
                        aria-pressed={active}
                        aria-label={`${r.label} ${f.label}`}
                        onClick={() => toggle(r.key, f.key)}
                        className={`px-3 py-1 rounded-md border text-[12px] font-mono transition-colors ${
                          active
                            ? 'bg-[#1E4D3B] border-[#1E4D3B] text-white'
                            : 'bg-[#F9F8F5] border-[#DCD9D0] text-[#585B60]'
                        }`}
                      >
                        {active ? 'ON' : 'OFF'}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#E9E7E0]">
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Octal code</span>
          <span className="font-mono text-[22px] font-medium text-[#1E4D3B]">{computed.octal}</span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Symbolic mode</span>
          <span className="font-mono text-[18px] font-medium text-[#141517]">{computed.symbolic}</span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Command</span>
          <code className="text-[13px] font-mono text-[#141517]">{computed.command}</code>
        </div>
      </div>
    </div>
  );
}

const PACKET_STEPS = [
  {
    id: 'dns',
    label: '1. DNS Lookup',
    detail: 'Your browser asks a DNS resolver for the IP address of cairn.academy.',
    wire: 'QUERY A cairn.academy  →  ANSWER 93.184.216.34 (TTL 300s)',
  },
  {
    id: 'tcp',
    label: '2. TCP Handshake',
    detail: 'Client and server exchange SYN, SYN-ACK, and ACK packets to guarantee reliable ordered delivery.',
    wire: 'Client → [SYN] → Server  |  Server → [SYN-ACK]  |  Client → [ACK] :443',
  },
  {
    id: 'tls',
    label: '3. TLS Encryption',
    detail: 'Both sides verify the server certificate and derive a shared symmetric session key.',
    wire: 'TLSv1.3 ClientHello → Certificate Verify → Shared Key Established',
  },
  {
    id: 'http',
    label: '4. HTTP Request',
    detail: 'An encrypted GET request travels over the tunnel asking for the lesson JSON.',
    wire: 'GET /api/progress HTTP/2  |  Authorization: Bearer ••••••',
  },
  {
    id: 'resp',
    label: '5. Server Response',
    detail: 'The server validates authentication, reads MongoDB, and returns a 200 OK JSON payload.',
    wire: 'HTTP/2 200 OK  |  Content-Type: application/json  |  { completed: 4 }',
  },
];

function NetworkPacketLab() {
  const [stepIdx, setStepIdx] = useState(0);
  const current = PACKET_STEPS[stepIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Network request stages">
        {PACKET_STEPS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === stepIdx}
            onClick={() => setStepIdx(idx)}
            className={`px-3 py-1.5 text-[12px] font-medium rounded-md border transition-colors ${
              idx === stepIdx
                ? 'bg-[#1E4D3B] border-[#1E4D3B] text-white'
                : 'bg-[#F9F8F5] border-[#DCD9D0] text-[#585B60] hover:text-[#141517]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="p-4 bg-[#F9F8F5] border border-[#E6E4DC] rounded-md space-y-2.5">
        <p className="text-[14px] text-[#141517] font-medium">{current.label}</p>
        <p className="text-[13.5px] text-[#52555A] leading-relaxed">{current.detail}</p>
        <div className="px-3.5 py-2.5 bg-[#1A1D1B] text-[#DCE6E1] rounded font-mono text-[12px] overflow-x-auto">
          {current.wire}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={stepIdx === 0}
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          className="h-8 px-3 rounded-md border border-[#DCD9D0] bg-white text-[12px] text-[#141517] disabled:opacity-40"
        >
          Previous stage
        </button>
        <span className="font-mono text-[12px] text-[#787B80]">
          Stage {stepIdx + 1} / {PACKET_STEPS.length}
        </span>
        <button
          type="button"
          disabled={stepIdx === PACKET_STEPS.length - 1}
          onClick={() => setStepIdx((i) => Math.min(PACKET_STEPS.length - 1, i + 1))}
          className="h-8 px-3 rounded-md bg-[#1E4D3B] text-white text-[12px] font-medium disabled:opacity-40"
        >
          Next stage
        </button>
      </div>
    </div>
  );
}

function ReactStateLab() {
  const [label, setLabel] = useState('Course Progress Card');
  const [count, setCount] = useState(2);
  const [accentMode, setAccentMode] = useState<'pine' | 'ochre'>('pine');

  const accentHex = accentMode === 'pine' ? '#1E4D3B' : '#9A6518';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="space-y-3">
        <p className="text-[12.5px] font-medium text-[#141517]">Parent State Controls</p>
        <label className="block space-y-1">
          <span className="text-[12px] text-[#585B60]">title prop</span>
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full h-9 px-3 text-[13px] bg-[#F9F8F5] border border-[#DCD9D0] rounded-md"
          />
        </label>
        <div className="flex items-center justify-between">
          <span className="text-[12px] text-[#585B60]">completed state</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCount((c) => Math.max(0, c - 1))}
              className="h-8 w-8 rounded border border-[#DCD9D0] bg-white font-mono"
            >
              −
            </button>
            <span className="font-mono text-[14px] w-6 text-center tabular-nums">{count}</span>
            <button
              type="button"
              onClick={() => setCount((c) => Math.min(5, c + 1))}
              className="h-8 w-8 rounded border border-[#DCD9D0] bg-white font-mono"
            >
              +
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[12px] text-[#585B60]">accent prop</span>
          <div className="flex gap-2">
            {(['pine', 'ochre'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setAccentMode(m)}
                className={`px-3 py-1 text-[12px] capitalize rounded-md border ${
                  accentMode === m
                    ? 'bg-[#141517] text-white border-[#141517]'
                    : 'bg-white text-[#585B60] border-[#DCD9D0]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-[12.5px] font-medium text-[#141517]">Rendered Child Output</p>
        <div className="p-4 bg-[#F9F8F5] border border-[#E2E0D9] rounded-md space-y-2.5">
          <p className="text-[15px] font-semibold text-[#141517]">{label || 'Untitled'}</p>
          <div className="h-2 bg-[#E5E3DA] rounded-full overflow-hidden">
            <div
              style={{ width: `${(count / 5) * 100}%`, backgroundColor: accentHex }}
              className="h-full transition-all duration-200"
            />
          </div>
          <p className="text-[12px] font-mono tabular-nums text-[#585B60]">
            {count}/5 sections ({Math.round((count / 5) * 100)}%)
          </p>
        </div>
        <pre className="p-3 bg-[#1A1D1B] text-[#DCE6E1] rounded font-mono text-[11.5px] overflow-x-auto">
{`<ProgressCard
  title="${label.slice(0, 28)}"
  completed={${count}}
  accent="${accentMode}"
/>`}
        </pre>
      </div>
    </div>
  );
}

function PasswordEntropyLab() {
  const [sample, setSample] = useState('Cairn-Study-2026!');
  const result = estimatePasswordEntropy(sample);

  const strengthColor =
    result.strength === 'Very strong' || result.strength === 'Strong'
      ? 'text-[#1E4D3B]'
      : result.strength === 'Fair'
        ? 'text-[#9A6518]'
        : 'text-[#B91C1C]';

  return (
    <div className="space-y-4">
      <label className="block space-y-1.5">
        <span className="text-[12.5px] font-medium text-[#141517]">
          Test a sample passphrase (calculated locally, never sent anywhere)
        </span>
        <input
          type="text"
          value={sample}
          onChange={(e) => setSample(e.target.value)}
          placeholder="Type a sample password or passphrase"
          className="w-full h-10 px-3 text-[14px] font-mono bg-[#F9F8F5] border border-[#DCD9D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E4D3B]"
        />
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-[#E9E7E0]">
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Entropy</span>
          <span className="font-mono text-[22px] font-medium tabular-nums text-[#141517]">
            {result.bits} bits
          </span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Character pool</span>
          <span className="font-mono text-[20px] font-medium tabular-nums text-[#141517]">
            {result.charsetSize}
          </span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Strength</span>
          <span className={`text-[18px] font-semibold ${strengthColor}`}>{result.strength}</span>
        </div>
        <div>
          <span className="block text-[11.5px] text-[#787B80]">Est. offline crack</span>
          <span className="text-[14px] font-medium text-[#141517]">{result.crackTimeLabel}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-[12px] text-[#585B60]">
        <button
          type="button"
          onClick={() => setSample('abc123')}
          className="underline decoration-[#C9C6BC] underline-offset-4 hover:text-[#141517]"
        >
          Weak example
        </button>
        <button
          type="button"
          onClick={() => setSample('purple-cedar-notebook-94')}
          className="underline decoration-[#C9C6BC] underline-offset-4 hover:text-[#141517]"
        >
          Long passphrase
        </button>
      </div>
    </div>
  );
}

export function InteractiveLab({ kind }: { kind: LabKind }) {
  return (
    <section
      aria-label="Interactive lab"
      className="bg-white border border-[#E2E0D9] rounded-lg p-5 sm:p-6 space-y-4"
    >
      <div className="flex items-baseline justify-between gap-2 border-b border-[#EEECE5] pb-3">
        <h2 className="text-[18px] font-semibold text-[#141517]">Interactive Lab</h2>
        <span className="text-[11.5px] font-mono text-[#787B80]">Instant browser simulation</span>
      </div>
      {kind === 'binary-logic' && <BinaryLogicLab />}
      {kind === 'sorting-stepper' && <SortingStepperLab />}
      {kind === 'contrast-lab' && <ContrastLab />}
      {kind === 'probability-sim' && <ProbabilitySimLab />}
      {kind === 'permissions-lab' && <PermissionsLab />}
      {kind === 'network-packet-lab' && <NetworkPacketLab />}
      {kind === 'react-state-lab' && <ReactStateLab />}
      {kind === 'password-entropy-lab' && <PasswordEntropyLab />}
    </section>
  );
}
