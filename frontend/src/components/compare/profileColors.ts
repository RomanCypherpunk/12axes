import type { CompareProfile } from '../../types/quiz';
import { resolveIdeologyColor } from '../../utils/ideologyColors';

// Cor de reserva por posição, para enquanto a resposta da API não chegou:
// Floresta e Carmim da identidade e o azul do eixo Estrutura.
export const PROFILE_COLORS = ['#102E24', '#880912', '#2F6DC0'];

/**
 * A cor de um perfil na comparação é a do espectro da ideologia: uma ideologia usa a própria categoria;
 * personalidade, país e partido usam a categoria da ideologia mais próxima. A posição na bússola não conta.
 */
export function colorOf(profile: CompareProfile, index: number): string {
  // Uma pessoa (na comparação entre pessoas, com iniciais) já traz em `category` a da ideologia mais próxima.
  if (profile.item.initials) return resolveIdeologyColor(profile.item.category).base;
  if (profile.item.type === 'ideology') return resolveIdeologyColor(profile.item.category, profile.item.id).base;
  const nearest = profile.nearest?.ideology;
  if (nearest) return resolveIdeologyColor(nearest.category, nearest.ideologyId).base;
  return profile.spectrum ? resolveIdeologyColor(profile.spectrum).base : PROFILE_COLORS[index];
}
