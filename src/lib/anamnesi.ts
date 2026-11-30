import { supabase } from './supabase';

// Anamnesi compilata dal cliente (medical_anamnesis). Si legge e si salva solo
// con le RPC mia_anamnesi() e salva_mia_anamnesi(): il database controlla il
// consenso dell'anamnesi firmato (comunicazione_sanitaria) e senza consenso non
// restituisce le risposte. Le domande sono quelle del modulo cartaceo
// «Anamnesi e informazioni personali».

export type Ciclo = 'regolare' | 'irregolare' | 'non_applicabile';

export type Anamnesi = {
  height_cm: number | null;
  weight_current_kg: number | null;
  weight_at_20_kg: number | null;
  hard_fat_loss_body_area: string | null;
  has_medical_conditions: boolean | null;
  medical_conditions_desc: string | null;
  takes_medications: boolean | null;
  medications_desc: string | null;
  has_frequent_disorders: boolean | null;
  frequent_disorders_desc: string | null;
  has_thyroid_issues: boolean | null;
  thyroid_issues_desc: string | null;
  /** Lo staff puo' aver scritto anche valori che il modulo non usa (menopausa...). */
  menstrual_cycle: string | null;
  has_food_allergies: boolean | null;
  food_allergies_desc: string | null;
  has_food_intolerances: boolean | null;
  food_intolerances_desc: string | null;
  anger_score: number | null;
  anxiety_score: number | null;
  sadness_score: number | null;
  perfectionism_score: number | null;
  hyperactivity_score: number | null;
  updated_at: string | null;
  updated_by_client_at: string | null;
};

export type StatoAnamnesi = {
  cliente: boolean;
  /** Consenso dell'anamnesi firmato e non revocato. */
  consenso: boolean;
  /** null senza consenso o se non e' mai stata compilata. */
  anamnesi: Anamnesi | null;
};

export type DatiAnamnesi = Omit<
  Anamnesi,
  'menstrual_cycle' | 'updated_at' | 'updated_by_client_at'
> & {
  menstrual_cycle: Ciclo | null;
};

export async function leggiMiaAnamnesi(): Promise<StatoAnamnesi> {
  const { data, error } = await supabase.rpc('mia_anamnesi');
  if (error) throw error;
  return data as unknown as StatoAnamnesi;
}

export class ConsensoMancante extends Error {}

/** Salva tutto il modulo. Senza consenso valido lancia ConsensoMancante. */
export async function salvaMiaAnamnesi(dati: DatiAnamnesi): Promise<StatoAnamnesi> {
  const { data, error } = await supabase.rpc('salva_mia_anamnesi', { p_dati: dati });
  if (error) {
    if (error.code === '42501' && error.message === 'consenso_mancante') {
      throw new ConsensoMancante(error.message);
    }
    throw error;
  }
  return data as unknown as StatoAnamnesi;
}
