import { describe, expect, it } from 'vitest';
import { answeredCount, parseProgress, restoreQuiz, restoreQuizForEdit, type SavedProgress } from './quizProgress';
import type { QuizPayload } from '../types/quiz';

const NOW = 1_800_000_000_000;

function progress(overrides: Partial<SavedProgress> = {}): SavedProgress {
  return {
    v: 2,
    variant: 'extreme',
    questionIds: ['estrutura_01', 'poder_02', 'moral_03'],
    answers: { estrutura_01: 'AGREE', poder_02: 'STRONGLY_DISAGREE' },
    archetypeChoices: { sociedade: 'A' },
    stage: 'quiz',
    index: 2,
    savedAt: NOW - 1000,
    ...overrides
  };
}

function payload(): QuizPayload {
  return {
    title: '12 Axes',
    description: '',
    variant: 'extreme',
    questionCount: 4,
    questionsPerAxis: 0,
    axes: [],
    answerOptions: [],
    questions: ['moral_03', 'estrutura_01', 'poder_02', 'tecnologia_04'].map((id) => ({
      id,
      axisId: id.split('_')[0],
      text: id,
      agreePole: 'LEFT' as const,
      weight: 1
    }))
  };
}

describe('parseProgress', () => {
  it('aceita um progresso válido', () => {
    const saved = progress();
    expect(parseProgress(JSON.stringify(saved), NOW)).toEqual(saved);
  });

  it('descarta ausente, inválido ou de outra versão', () => {
    expect(parseProgress(null, NOW)).toBeNull();
    expect(parseProgress('{quebrado', NOW)).toBeNull();
    expect(parseProgress(JSON.stringify(progress({ v: 99 })), NOW)).toBeNull();
    expect(parseProgress(JSON.stringify(progress({ v: 0 })), NOW)).toBeNull();
  });

  // O hinduísmo ocupou a letra E da pergunta de religião e "sem religião" passou de E para F.
  it('migra progresso v1: "sem religião" (E) vira F e a versão sobe para 2', () => {
    const migrated = parseProgress(
      JSON.stringify(progress({ v: 1, archetypeChoices: { sociedade: 'A', religiao: 'E' } })),
      NOW
    );
    expect(migrated?.v).toBe(2);
    expect(migrated?.archetypeChoices).toEqual({ sociedade: 'A', religiao: 'F' });
  });

  it('migra progresso v1 sem mexer nas letras A-D da religião nem na vertente cristã', () => {
    for (const letter of ['A', 'B', 'C', 'D']) {
      const migrated = parseProgress(
        JSON.stringify(progress({ v: 1, archetypeChoices: { religiao: letter, denominacao: 'B' } })),
        NOW
      );
      expect(migrated?.archetypeChoices).toEqual({ religiao: letter, denominacao: 'B' });
    }
  });

  it('progresso v2: E é o hinduísmo e continua E', () => {
    const saved = progress({ archetypeChoices: { religiao: 'E' } });
    expect(parseProgress(JSON.stringify(saved), NOW)?.archetypeChoices.religiao).toBe('E');
  });

  it('descarta progresso antigo demais', () => {
    const tooOld = progress({ savedAt: NOW - 8 * 24 * 60 * 60 * 1000 });
    expect(parseProgress(JSON.stringify(tooOld), NOW)).toBeNull();
  });

  it('aceita respostas precisas da barra (inclusive 0 e 100) junto com as de opção', () => {
    const answers = { estrutura_01: 'P0', poder_02: 'P100', moral_03: 'P37', tecnologia_04: 'AGREE' } as SavedProgress['answers'];
    expect(parseProgress(JSON.stringify(progress({ answers })), NOW)?.answers).toEqual(answers);
  });

  it('descarta resposta precisa fora de 0 a 100 ou mal formada', () => {
    for (const bad of ['P101', 'P-1', 'P5.5', 'P', 'p20']) {
      const answers = { estrutura_01: bad } as unknown as SavedProgress['answers'];
      expect(parseProgress(JSON.stringify(progress({ answers })), NOW)).toBeNull();
    }
  });

  it('descarta resposta, variante ou etapa desconhecidas', () => {
    expect(parseProgress(JSON.stringify(progress({ answers: { estrutura_01: 'TALVEZ' as never } })), NOW)).toBeNull();
    expect(parseProgress(JSON.stringify(progress({ variant: 'enorme' as never })), NOW)).toBeNull();
    expect(parseProgress(JSON.stringify(progress({ stage: 'fim' as never })), NOW)).toBeNull();
    expect(parseProgress(JSON.stringify(progress({ questionIds: [] })), NOW)).toBeNull();
    expect(parseProgress(JSON.stringify(progress({ index: -1 })), NOW)).toBeNull();
  });
});

describe('restoreQuiz', () => {
  it('remonta as perguntas na ordem guardada, mesmo que o servidor mande em outra', () => {
    const quiz = restoreQuiz(payload(), progress());
    expect(quiz?.questions.map((q) => q.id)).toEqual(['estrutura_01', 'poder_02', 'moral_03']);
    expect(quiz?.questionCount).toBe(3);
    expect(quiz?.variant).toBe('extreme');
  });

  it('não retoma se alguma pergunta deixou de existir', () => {
    expect(restoreQuiz(payload(), progress({ questionIds: ['estrutura_01', 'removida_99'] }))).toBeNull();
  });
});

describe('restoreQuizForEdit', () => {
  it('troca a pergunta removida por outra do mesmo eixo, na mesma posição', () => {
    const restored = restoreQuizForEdit(payload(), progress({ questionIds: ['estrutura_01', 'tecnologia_09', 'moral_03'] }));
    expect(restored?.quiz.questions.map((q) => q.id)).toEqual(['estrutura_01', 'tecnologia_04', 'moral_03']);
    expect(restored?.replacements).toEqual({ tecnologia_09: 'tecnologia_04' });
  });

  it('não muda nada quando todas as perguntas ainda existem', () => {
    expect(restoreQuizForEdit(payload(), progress())?.replacements).toEqual({});
  });

  it('desiste se o eixo não tem pergunta de reserva', () => {
    expect(restoreQuizForEdit(payload(), progress({ questionIds: ['estrutura_01', 'diplomacia_08'] }))).toBeNull();
  });
});

describe('answeredCount', () => {
  it('conta só respostas de perguntas desta sequência', () => {
    expect(answeredCount(progress({ answers: { estrutura_01: 'AGREE', fora_01: 'AGREE' } }))).toBe(1);
  });
});
