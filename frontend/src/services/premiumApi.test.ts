import { describe, expect, it } from 'vitest';
import { archetypeOnly } from './premiumApi';

describe('archetypeOnly', () => {
  it('tira as escolhas de religião, que o servidor não aceita como arquétipo', () => {
    expect(
      archetypeOnly({ sociedade: 'sociedade-centro-1', poder: 'poder-esquerda-2', religiao: 'budismo', denominacao: 'catolico' })
    ).toEqual({ sociedade: 'sociedade-centro-1', poder: 'poder-esquerda-2' });
  });

  it('mantém as alternativas de arquétipo como estão', () => {
    expect(archetypeOnly({ mundo: 'mundo-direita-1', tecnologia: 'tecnologia-centro-3' })).toEqual({
      mundo: 'mundo-direita-1',
      tecnologia: 'tecnologia-centro-3'
    });
  });

  it('também tira a vertente islâmica, que o servidor recusa como arquétipo', () => {
    expect(archetypeOnly({ poder: 'poder-centro-1', religiao: 'C', 'vertente-islamica': 'B' })).toEqual({ poder: 'poder-centro-1' });
  });

  it('tira as letras do banco antigo de arquétipo, que o servidor não reconhece mais', () => {
    expect(archetypeOnly({ sociedade: 'A', poder: 'poder-centro-1' })).toEqual({ poder: 'poder-centro-1' });
  });
});
