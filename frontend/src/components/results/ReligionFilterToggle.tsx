import { createContext, useContext } from 'react';
import { t } from '../../i18n';

export interface ReligionFilterState {
  on: boolean;
  busy: boolean;
  onToggle: () => void;
}

/** null = sem religião escolhida (ou fora do resultado): o interruptor não aparece. */
export const ReligionFilterContext = createContext<ReligionFilterState | null>(null);

/** Interruptor discreto no canto de uma seção; vale para o resultado inteiro. */
export function ReligionFilterToggle() {
  const filter = useContext(ReligionFilterContext);
  if (!filter) return null;
  return (
    <div className="e-religion-filter">
      <button type="button" role="switch" aria-checked={filter.on} disabled={filter.busy} onClick={filter.onToggle}>
        {t.religionFilterToggle}
        <span className="e-religion-filter-track" aria-hidden="true" />
      </button>
    </div>
  );
}
