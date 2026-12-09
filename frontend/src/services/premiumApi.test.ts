import { describe, expect, it } from 'vitest';
import { archetypeOnly } from './premiumApi';

describe('archetypeOnly', () => {
  it('tira as escolhas de religião, que o servidor não aceita como arquétipo', () => {
    expect(
      archetypeOnly({ sociedade: 'sociedade-2-1-1', estrutura: 'estrutura-1-2', religiao: 'budismo', denominacao: 'catolico' })
    ).toEqual({ sociedade: 'sociedade-2-1-1', estrutura: 'estrutura-1-2' });
  });

  it('mantém as alternativas de arquétipo como estão', () => {
    expect(archetypeOnly({ geopolitica: 'geopolitica-3-1-1', tecnologia: 'tecnologia-2-2' })).toEqual({
      geopolitica: 'geopolitica-3-1-1',
      tecnologia: 'tecnologia-2-2'
    });
  });

  it('também tira a vertente islâmica, que o servidor recusa como arquétipo', () => {
    expect(archetypeOnly({ estrutura: 'estrutura-1-1', religiao: 'C', 'vertente-islamica': 'B' })).toEqual({ estrutura: 'estrutura-1-1' });
  });

  it('tira as letras do banco antigo de arquétipo, que o servidor não reconhece mais', () => {
    expect(archetypeOnly({ sociedade: 'A', estrutura: 'estrutura-1-1' })).toEqual({ estrutura: 'estrutura-1-1' });
  });
});
