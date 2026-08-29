type IControl = {
  label: string;
  hint: string;
  on: boolean;
};

const controls: IControl[] = [
  { label: 'Izinkan balasan', hint: 'Orang lain bisa membalas post ini.', on: true },
  {
    label: 'Izinkan chat langsung',
    hint: 'Buka pesan langsung dari post ini.',
    on: false,
  },
];

const ControlCard = () => (
  <div className="compose mx-auto w-full max-w-sm p-6">
    <div className="mb-5 flex items-center justify-between">
      <span className="font-semibold text-mist">Pengaturan post</span>
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-glow">
        per post
      </span>
    </div>
    <ul className="space-y-5">
      {controls.map((control) => (
        <li key={control.label} className="flex items-start justify-between gap-4">
          <span>
            <span className="block text-mist">{control.label}</span>
            <span className="mt-1 block text-sm text-slate-2">{control.hint}</span>
          </span>
          <span
            className={control.on ? 'switch on' : 'switch'}
            aria-hidden="true"
          />
        </li>
      ))}
    </ul>
  </div>
);

export { ControlCard };
