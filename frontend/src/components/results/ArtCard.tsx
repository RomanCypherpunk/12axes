import { useContext, useId, useState, type ReactNode } from 'react';
import { t } from '../../i18n';
import { ProfileLinks, WikiButton, type ProfileRef } from './parts';
import '../../styles/archetype.css';
import '../../styles/match-art.css';

interface ArtCardProps {
  visual: ReactNode;
  compatibility: number;
  name: string;
  /** Nome de exibição quando difere de `name` (subregião: o nome sem o país). */
  title?: string;
  role: string;
  /** Linha acima da descrição (o período). */
  eyebrow?: string | null;
  description: string;
  /** Rótulo acima do nome, quando não é o "mais compatível". */
  kicker?: string;
  /** Aviso curto depois da descrição, também atrás do "saber mais". */
  note?: string;
  /** Ícones no canto da imagem (ex.: bandeira e logo do partido do candidato). */
  badges?: ReactNode;
  /** Perfil do card: na wiki o nome vira link para a página dele. */
  profile?: ProfileRef;
  className?: string;
}

/** O item mais compatível no formato do cartão de arquétipo: imagem de um lado e, do outro, a compatibilidade, o nome
 * e o papel. A descrição fica atrás do "saber mais". */
export function ArtCard({ visual, compatibility, name, title, role, eyebrow, description, kicker, note, badges, profile, className }: ArtCardProps) {
  const [open, setOpen] = useState(false);
  const moreId = useId();
  const hrefOf = useContext(ProfileLinks);
  const href = profile && hrefOf ? hrefOf(profile) : null;
  const shownName = title ?? name;

  return (
    <div className={className ? `e-art-wrap ${className}` : 'e-art-wrap'}>
      <article className="e-arch-card e-art-card">
        <div className="e-arch-art">
          {visual}
          {badges && <div className="e-art-badges">{badges}</div>}
        </div>
        <div className="e-arch-body">
          <p className="e-art-match">
            <strong>{Math.round(compatibility)}%</strong>
          </p>
          <p className="e-art-kicker">{kicker ?? t.matchTopKicker}</p>
          <h3>{href ? <a href={href} target="_blank" rel="noopener">{shownName}</a> : shownName}</h3>
          <p className="e-art-role">{role}</p>
          {description && (
            <>
              <button type="button" className="e-arch-toggle" aria-expanded={open} aria-controls={moreId} onClick={() => setOpen(!open)}>
                {t.knowMoreAbout(name)}
              </button>
              <div id={moreId} className={open ? 'e-arch-more' : 'e-arch-more is-closed'}>
                {eyebrow && <p className="e-arch-eyebrow">{eyebrow}</p>}
                <p className="e-arch-desc">{description}</p>
                {note && <p className="e-arch-desc">{note}</p>}
                {open && <WikiButton profile={profile} />}
              </div>
            </>
          )}
        </div>
      </article>
    </div>
  );
}
