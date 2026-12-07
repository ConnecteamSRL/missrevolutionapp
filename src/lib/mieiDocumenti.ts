import { FunctionsHttpError } from '@supabase/supabase-js';
import { File as LocalFile } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { supabase } from './supabase';
import { cartellaDocumenti } from '@/src/utils/cacheUtente';
import { Database } from '@mr-types/database.types';

// Documenti da firmare e firmati del cliente (documenti_firma sul backoffice).
// L'elenco arriva da miei_documenti(): stato gia' ridotto dal server. Rinvio
// della mail e scaricamento passano dalla funzione edge miei-documenti, che
// controlla che il documento sia di chi chiama.

type Riga = Database['public']['Functions']['miei_documenti']['Returns'][number];

/**
 * firmato: firmato online o su carta; da_firmare: la mail si puo' rimandare;
 * non_firmato: rifiutato o scaduto, serve un nuovo invio della palestra.
 */
export type StatoDocumento = 'firmato' | 'da_firmare' | 'non_firmato';

export type MioDocumento = Omit<Riga, 'stato' | 'canale'> & {
  stato: StatoDocumento;
  canale: 'docuseal' | 'carta';
};

/**
 * Percorso «Consenso e anamnesi»: chi ha il percorso acceso e non ha ancora
 * firmato il consenso riceve da miei_documenti() una riga «da firmare» con
 * id = id della persona (non un documento: il documento nasce nel percorso
 * web). «Firma» su quella riga fa mandare da miei-documenti la mail con il
 * link del percorso, dove si risponde alle domande e si firma.
 */
export function rigaDelPercorso(documento: MioDocumento, idUtente: string | null): boolean {
  return !!idUtente && documento.id.toLowerCase() === idUtente.toLowerCase();
}

export async function leggiMieiDocumenti(): Promise<MioDocumento[]> {
  const { data, error } = await supabase.rpc('miei_documenti');
  if (error) throw error;
  return (data ?? []) as MioDocumento[];
}

export type EsitoRinvio =
  | { esito: 'inviata' }
  | { esito: 'appena_inviata' }
  | { esito: 'gia_firmato' }
  | { esito: 'non_piu_firmabile' };

async function erroreDellaFunzione(error: unknown): Promise<string | null> {
  if (!(error instanceof FunctionsHttpError)) return null;
  const body = await (error.context as Response).json().catch(() => null);
  return typeof body?.errore === 'string' ? body.errore : null;
}

/**
 * Fa rimandare da DocuSeal la mail con il link per firmare; per la riga del
 * percorso, la mail con il link del percorso.
 */
export async function rimandaMail(documentoId: string): Promise<EsitoRinvio> {
  const { error } = await supabase.functions.invoke('miei-documenti', {
    body: { azione: 'rinvia', documento_id: documentoId },
  });
  if (!error) return { esito: 'inviata' };
  switch (await erroreDellaFunzione(error)) {
    case 'rinvio_troppo_ravvicinato':
    case 'rinvio_in_corso':
      return { esito: 'appena_inviata' };
    case 'gia_completato':
      return { esito: 'gia_firmato' };
    case 'stato_non_ammesso':
    // Il documento (o il percorso) non c'e' piu' per chi chiama.
    case 'documento_non_trovato':
      return { esito: 'non_piu_firmabile' };
    default:
      throw error;
  }
}

function nomeFile(documento: MioDocumento): string {
  const data = documento.firmato_il
    ? new Date(documento.firmato_il).toLocaleDateString('it-IT').replace(/\//g, '-')
    : '';
  const base = [documento.titolo || 'Documento', data].filter(Boolean).join(' - ');
  return `${base.replace(/[\\/:*?"<>|]/g, '-')}.pdf`;
}

/**
 * Scarica il PDF firmato nella cache privata e lo passa al sistema, che lo
 * mostra, lo salva o lo condivide. L'URL firmato vale 60 secondi: si chiede al
 * momento del tocco.
 */
export async function scaricaDocumento(documento: MioDocumento): Promise<'condiviso' | 'salvato'> {
  const { data, error } = await supabase.functions.invoke('miei-documenti', {
    body: { azione: 'scarica', documento_id: documento.id },
  });
  if (error) throw error;
  if (typeof data?.url !== 'string') throw new Error('miei-documenti: risposta inattesa');

  const nome = nomeFile(documento);
  const scaricato = await LocalFile.downloadFileAsync(
    data.url,
    new LocalFile(cartellaDocumenti(), nome),
    { idempotent: true },
  );
  if (!(await Sharing.isAvailableAsync())) return 'salvato';
  await Sharing.shareAsync(scaricato.uri, {
    dialogTitle: nome,
    mimeType: 'application/pdf',
    UTI: 'com.adobe.pdf',
  });
  return 'condiviso';
}
