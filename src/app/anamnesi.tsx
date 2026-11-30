import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { FileSignature } from 'lucide-react-native';
import ContentScreenLayout from '@components/layouts/ContentScreenLayout';
import { FormScrollLayout } from '@components/layouts/FormScrollLayout';
import {
  CampoTesto,
  Domanda,
  DomandaSiNo,
  Errore,
  ScalaDaUnoADieci,
} from '@components/anamnesi/CampiAnamnesi';
import { colors, GraphitFonts } from '@/src/theme';
import { useTheme } from '@/src/contexts/ThemeContext';
import { useUser } from '@/src/contexts/UserContext';
import { AppTheme } from '@mr-types/theme.types';
import { useMiaAnamnesi } from '@/src/hooks/core/useMiaAnamnesi';
import { useMieiDocumenti } from '@/src/hooks/core/useMieiDocumenti';
import { useRefreshOnFocus } from '@/src/hooks/core/useRefreshOnFocus';
import { useLayoutStretto } from '@/src/hooks/core/useLayoutStretto';
import { Anamnesi, ConsensoMancante, DatiAnamnesi, salvaMiaAnamnesi } from '@/src/lib/anamnesi';

const ERRORE_CONNESSIONE = 'Controlla la connessione e riprova.';

type Modulo = {
  altezza: string;
  peso: string;
  peso20: string;
  zone: string;
  patologie: boolean | null;
  patologieDesc: string;
  medicinali: boolean | null;
  medicinaliDesc: string;
  disturbi: boolean | null;
  disturbiDesc: string;
  tiroide: boolean | null;
  tiroideDesc: string;
  ciclo: boolean | null;
  cicloRegolare: boolean | null;
  allergie: boolean | null;
  allergieDesc: string;
  intolleranze: boolean | null;
  intolleranzeDesc: string;
  rabbia: number | null;
  ansia: number | null;
  tristezza: number | null;
  perfezionismo: number | null;
  iperattivita: number | null;
};

const EMOZIONI: { chiave: keyof Modulo; etichetta: string }[] = [
  { chiave: 'rabbia', etichetta: 'Rabbia' },
  { chiave: 'ansia', etichetta: 'Ansia' },
  { chiave: 'tristezza', etichetta: 'Tristezza o malinconia' },
  { chiave: 'perfezionismo', etichetta: 'Perfezionismo, preoccupazione o rimuginio' },
  { chiave: 'iperattivita', etichetta: 'Iperattività' },
];

const numero = (v: number | null) => (v == null ? '' : String(v).replace('.', ','));

function moduloDa(a: Anamnesi | null): Modulo {
  // Una riga creata dallo staff ha patologie e allergie a «no» per default:
  // finche' il cliente non ha mai salvato, quel «no» non e' una sua risposta.
  const dalCliente = !!a?.updated_by_client_at;
  const siNo = (v: boolean | null | undefined, desc?: string | null) =>
    desc ? true : v == null || (!dalCliente && v === false) ? null : v;
  const ciclo = a?.menstrual_cycle ?? null;
  return {
    altezza: numero(a?.height_cm ?? null),
    peso: numero(a?.weight_current_kg ?? null),
    peso20: numero(a?.weight_at_20_kg ?? null),
    zone: a?.hard_fat_loss_body_area ?? '',
    patologie: siNo(a?.has_medical_conditions, a?.medical_conditions_desc),
    patologieDesc: a?.medical_conditions_desc ?? '',
    medicinali: siNo(a?.takes_medications, a?.medications_desc),
    medicinaliDesc: a?.medications_desc ?? '',
    disturbi: siNo(a?.has_frequent_disorders, a?.frequent_disorders_desc),
    disturbiDesc: a?.frequent_disorders_desc ?? '',
    tiroide: siNo(a?.has_thyroid_issues, a?.thyroid_issues_desc),
    tiroideDesc: a?.thyroid_issues_desc ?? '',
    ciclo:
      ciclo === 'regolare' || ciclo === 'irregolare'
        ? true
        : ciclo === 'non_applicabile' || ciclo === 'menopausa' || ciclo === 'in_menopausa'
          ? false
          : null,
    cicloRegolare: ciclo === 'regolare' ? true : ciclo === 'irregolare' ? false : null,
    allergie: siNo(a?.has_food_allergies, a?.food_allergies_desc),
    allergieDesc: a?.food_allergies_desc ?? '',
    intolleranze: siNo(a?.has_food_intolerances, a?.food_intolerances_desc),
    intolleranzeDesc: a?.food_intolerances_desc ?? '',
    rabbia: a?.anger_score ?? null,
    ansia: a?.anxiety_score ?? null,
    tristezza: a?.sadness_score ?? null,
    perfezionismo: a?.perfectionism_score ?? null,
    iperattivita: a?.hyperactivity_score ?? null,
  };
}

/** Numero scritto dall'utente («165», «62,5»); null se vuoto, NaN se non valido. */
function leggiNumero(testo: string): number | null {
  const t = testo.trim().replace(',', '.');
  if (!t) return null;
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

function fuori(v: number | null, min: number, max: number, obbligatorio: boolean): boolean {
  if (v == null) return obbligatorio;
  return Number.isNaN(v) || v < min || v > max;
}

/**
 * Profilo → Anamnesi: il cliente compila da solo l'anamnesi, con le domande del
 * modulo cartaceo. Si apre solo con il consenso dell'anamnesi firmato; lo
 * controlla anche il database, che senza consenso non restituisce le risposte e
 * non le salva.
 *
 * Accessibilita': modulo in FormScrollLayout (scorre con tastiera, testo al
 * 200% e zoom), nessuna animazione, errori scritti sotto la domanda.
 */
export default function AnamnesiScreen() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const router = useRouter();
  const stretto = useLayoutStretto();
  const { me } = useUser();
  const maschio = me?.profile?.gender === 'maschio';
  const { data, setData, loading, error, refetch, refresh } = useMiaAnamnesi();
  const senzaConsenso = !!data && data.cliente && !data.consenso;
  const { data: documenti } = useMieiDocumenti(senzaConsenso);
  const daFirmare = documenti.some((d) => d.stato === 'da_firmare');

  const [modulo, setModulo] = useState<Modulo>(() => moduloDa(null));
  const [tentato, setTentato] = useState(false);
  const [salvando, setSalvando] = useState(false);

  useRefreshOnFocus(() => {
    // Al ritorno sulla schermata si ricontrolla il consenso, senza perdere
    // quello che si sta scrivendo.
    if (!data?.consenso) refresh();
  });

  useEffect(() => {
    if (data?.consenso) setModulo(moduloDa(data.anamnesi));
  }, [data]);

  const imposta = <K extends keyof Modulo>(chiave: K, valore: Modulo[K]) =>
    setModulo((m) => ({ ...m, [chiave]: valore }));

  const altezza = leggiNumero(modulo.altezza);
  const peso = leggiNumero(modulo.peso);
  const peso20 = leggiNumero(modulo.peso20);
  const errori = {
    altezza: fuori(altezza, 100, 250, true),
    peso: fuori(peso, 25, 350, true),
    peso20: fuori(peso20, 25, 350, false),
    patologie: modulo.patologie === null,
    patologieDesc: modulo.patologie === true && !modulo.patologieDesc.trim(),
    medicinali: modulo.medicinali === null,
    medicinaliDesc: modulo.medicinali === true && !modulo.medicinaliDesc.trim(),
    disturbi: modulo.disturbi === null,
    disturbiDesc: modulo.disturbi === true && !modulo.disturbiDesc.trim(),
    tiroide: modulo.tiroide === null,
    tiroideDesc: modulo.tiroide === true && !modulo.tiroideDesc.trim(),
    ciclo: !maschio && modulo.ciclo === null,
    cicloRegolare: !maschio && modulo.ciclo === true && modulo.cicloRegolare === null,
    allergie: modulo.allergie === null,
    allergieDesc: modulo.allergie === true && !modulo.allergieDesc.trim(),
    intolleranze: modulo.intolleranze === null,
    intolleranzeDesc: modulo.intolleranze === true && !modulo.intolleranzeDesc.trim(),
    rabbia: modulo.rabbia === null,
    ansia: modulo.ansia === null,
    tristezza: modulo.tristezza === null,
    perfezionismo: modulo.perfezionismo === null,
    iperattivita: modulo.iperattivita === null,
  };
  const mostra = (k: keyof typeof errori) => tentato && errori[k];

  const salva = async () => {
    setTentato(true);
    if (Object.values(errori).some(Boolean)) {
      Alert.alert(
        'Mancano alcune risposte',
        'Sotto le domande da completare trovi l’indicazione di cosa manca.',
      );
      return;
    }
    const testo = (si: boolean | null, t: string) => (si ? t.trim() : null);
    const dati: DatiAnamnesi = {
      height_cm: altezza,
      weight_current_kg: peso,
      weight_at_20_kg: peso20,
      hard_fat_loss_body_area: modulo.zone.trim() || null,
      has_medical_conditions: modulo.patologie,
      medical_conditions_desc: testo(modulo.patologie, modulo.patologieDesc),
      takes_medications: modulo.medicinali,
      medications_desc: testo(modulo.medicinali, modulo.medicinaliDesc),
      has_frequent_disorders: modulo.disturbi,
      frequent_disorders_desc: testo(modulo.disturbi, modulo.disturbiDesc),
      has_thyroid_issues: modulo.tiroide,
      thyroid_issues_desc: testo(modulo.tiroide, modulo.tiroideDesc),
      menstrual_cycle: maschio
        ? 'non_applicabile'
        : modulo.ciclo === false
          ? 'non_applicabile'
          : modulo.cicloRegolare
            ? 'regolare'
            : 'irregolare',
      has_food_allergies: modulo.allergie,
      food_allergies_desc: testo(modulo.allergie, modulo.allergieDesc),
      has_food_intolerances: modulo.intolleranze,
      food_intolerances_desc: testo(modulo.intolleranze, modulo.intolleranzeDesc),
      anger_score: modulo.rabbia,
      anxiety_score: modulo.ansia,
      sadness_score: modulo.tristezza,
      perfectionism_score: modulo.perfezionismo,
      hyperactivity_score: modulo.iperattivita,
    };
    setSalvando(true);
    try {
      setData(await salvaMiaAnamnesi(dati));
      setTentato(false);
      Alert.alert(
        'Anamnesi salvata',
        'Lo staff della tua palestra vede subito le tue risposte. Puoi aggiornarle quando vuoi.',
      );
    } catch (err) {
      if (err instanceof ConsensoMancante) {
        Alert.alert(
          'Serve il consenso firmato',
          'Il consenso dell’anamnesi non risulta più valido. Le risposte non sono state salvate.',
        );
        refetch();
      } else {
        if (__DEV__) console.error('[anamnesi] salva', err);
        Alert.alert('Errore', `Non è stato possibile salvare l’anamnesi. ${ERRORE_CONNESSIONE}`);
      }
    } finally {
      setSalvando(false);
    }
  };

  if (loading) {
    return (
      <ContentScreenLayout title="Anamnesi">
        <View style={styles.centro}>
          <ActivityIndicator size="small" color={theme.accent} />
        </View>
      </ContentScreenLayout>
    );
  }

  if (error || !data) {
    return (
      <ContentScreenLayout title="Anamnesi">
        <ScrollView contentContainerStyle={styles.scrollCentro}>
          <Text style={styles.testoCentrato}>Non è stato possibile caricare l’anamnesi.</Text>
          <TouchableOpacity
            style={styles.bottoneSecondario}
            onPress={refetch}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={styles.bottoneSecondarioTesto}>Riprova</Text>
          </TouchableOpacity>
        </ScrollView>
      </ContentScreenLayout>
    );
  }

  if (!data.consenso) {
    const lato = stretto ? 56 : 72;
    return (
      <ContentScreenLayout title="Anamnesi">
        <ScrollView
          contentContainerStyle={styles.scrollCentro}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.bloccoContenuto}>
            {/* Decorativo: il significato e' nel titolo. */}
            <View
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={[styles.cerchio, { width: lato, height: lato, borderRadius: lato / 2 }]}
            >
              <FileSignature size={Math.round(lato * 0.45)} color={theme.secondary} />
            </View>
            {/* Tetto 1,6 come gli altri titoli lunghi: «anamnesi» resta intera. */}
            <Text
              style={styles.bloccoTitolo}
              accessibilityRole="header"
              maxFontSizeMultiplier={1.6}
            >
              Serve il consenso firmato
            </Text>
            <Text style={styles.testoCentrato}>
              {data.cliente
                ? daFirmare
                  ? 'Per compilare l’anamnesi devi prima firmare il consenso che ti abbiamo mandato. Lo trovi nei tuoi documenti.'
                  : 'Per compilare l’anamnesi devi prima firmare il consenso. Chiedi alla tua palestra di mandartelo.'
                : 'L’anamnesi la compilano i clienti dall’app.'}
            </Text>
            {data.cliente &&
              (daFirmare ? (
                <TouchableOpacity
                  style={styles.bottone}
                  onPress={() => router.push('/documenti')}
                  activeOpacity={0.85}
                  accessibilityRole="button"
                >
                  <Text style={styles.bottoneTesto}>Vai ai documenti</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.bottone}
                  onPress={() => router.push('/(chat)/chat')}
                  activeOpacity={0.85}
                  accessibilityRole="button"
                >
                  <Text style={styles.bottoneTesto}>Scrivi alla palestra</Text>
                </TouchableOpacity>
              ))}
          </View>
        </ScrollView>
      </ContentScreenLayout>
    );
  }

  const ultimoSalvataggio = data.anamnesi?.updated_at
    ? new Date(data.anamnesi.updated_at).toLocaleDateString('it-IT', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;

  return (
    <ContentScreenLayout title="Anamnesi">
      <FormScrollLayout contentContainerStyle={styles.scroll}>
        <View style={styles.intro}>
          <Text style={styles.introTesto}>
            Rispondi a tutte le domande. Le tue risposte le vede lo staff della tua palestra.
          </Text>
          {!!ultimoSalvataggio && (
            <Text style={styles.introNota}>Ultimo aggiornamento: {ultimoSalvataggio}</Text>
          )}
        </View>

        <View style={styles.sezione}>
          <Text style={styles.sezioneTitolo} accessibilityRole="header">
            Informazioni generali
          </Text>
          <CampoTesto
            etichetta="Altezza"
            unita="cm"
            numerico
            valore={modulo.altezza}
            onChange={(v) => imposta('altezza', v)}
            errore={mostra('altezza')}
            testoErrore="Scrivi l’altezza in centimetri, per esempio 165."
          />
          <CampoTesto
            etichetta="Peso"
            unita="kg"
            numerico
            valore={modulo.peso}
            onChange={(v) => imposta('peso', v)}
            errore={mostra('peso')}
            testoErrore="Scrivi il peso in chilogrammi, per esempio 62,5."
          />
          <CampoTesto
            etichetta="Quanto pesavi a 20 anni?"
            unita="kg"
            numerico
            valore={modulo.peso20}
            onChange={(v) => imposta('peso20', v)}
            errore={mostra('peso20')}
            testoErrore="Scrivi il peso in chilogrammi, oppure lascia vuoto se non lo ricordi."
          />
          <CampoTesto
            etichetta="In quali parti del corpo fai più fatica a dimagrire?"
            multilinea
            valore={modulo.zone}
            onChange={(v) => imposta('zone', v)}
          />
        </View>

        <View style={styles.sezione}>
          <Text style={styles.sezioneTitolo} accessibilityRole="header">
            Disturbi e patologie
          </Text>
          <DomandaSiNo
            domanda="Hai malattie o patologie da segnalare?"
            valore={modulo.patologie}
            onChange={(v) => imposta('patologie', v)}
            errore={mostra('patologie')}
            dettaglio={{
              etichetta: 'Quali?',
              valore: modulo.patologieDesc,
              onChange: (v) => imposta('patologieDesc', v),
              errore: mostra('patologieDesc'),
            }}
          />
          <DomandaSiNo
            domanda="Attualmente prendi medicinali?"
            valore={modulo.medicinali}
            onChange={(v) => imposta('medicinali', v)}
            errore={mostra('medicinali')}
            dettaglio={{
              etichetta: 'Quali medicinali prendi?',
              valore: modulo.medicinaliDesc,
              onChange: (v) => imposta('medicinaliDesc', v),
              errore: mostra('medicinaliDesc'),
            }}
          />
          <DomandaSiNo
            domanda="Soffri di disturbi frequenti?"
            nota="Per esempio emicrania o reflusso gastrico."
            valore={modulo.disturbi}
            onChange={(v) => imposta('disturbi', v)}
            errore={mostra('disturbi')}
            dettaglio={{
              etichetta: 'Di quali disturbi soffri?',
              valore: modulo.disturbiDesc,
              onChange: (v) => imposta('disturbiDesc', v),
              errore: mostra('disturbiDesc'),
            }}
          />
          <DomandaSiNo
            domanda="Hai qualche problema di tiroide?"
            valore={modulo.tiroide}
            onChange={(v) => imposta('tiroide', v)}
            errore={mostra('tiroide')}
            dettaglio={{
              etichetta: 'Che tipo di problema?',
              valore: modulo.tiroideDesc,
              onChange: (v) => imposta('tiroideDesc', v),
              errore: mostra('tiroideDesc'),
            }}
          />
          {!maschio && (
            <>
              <DomandaSiNo
                domanda="Hai il ciclo mestruale?"
                valore={modulo.ciclo}
                onChange={(v) => imposta('ciclo', v)}
                errore={mostra('ciclo')}
              />
              {modulo.ciclo === true && (
                <DomandaSiNo
                  domanda="Il ciclo è regolare?"
                  valore={modulo.cicloRegolare}
                  onChange={(v) => imposta('cicloRegolare', v)}
                  errore={mostra('cicloRegolare')}
                />
              )}
            </>
          )}
        </View>

        <View style={styles.sezione}>
          <Text style={styles.sezioneTitolo} accessibilityRole="header">
            Allergie e intolleranze alimentari
          </Text>
          <Text style={styles.sezioneNota}>
            Allergie e intolleranze sono due cose diverse: indica con precisione solo quelle
            certificate.
          </Text>
          <DomandaSiNo
            domanda="Hai allergie alimentari certificate?"
            valore={modulo.allergie}
            onChange={(v) => imposta('allergie', v)}
            errore={mostra('allergie')}
            dettaglio={{
              etichetta: 'Quali allergie hai, e quali alimenti non puoi mangiare?',
              valore: modulo.allergieDesc,
              onChange: (v) => imposta('allergieDesc', v),
              errore: mostra('allergieDesc'),
            }}
          />
          <DomandaSiNo
            domanda="Hai intolleranze alimentari certificate?"
            nota="Solo quelle certificate."
            valore={modulo.intolleranze}
            onChange={(v) => imposta('intolleranze', v)}
            errore={mostra('intolleranze')}
            dettaglio={{
              etichetta: 'Quali intolleranze hai, e quali alimenti non puoi mangiare?',
              valore: modulo.intolleranzeDesc,
              onChange: (v) => imposta('intolleranzeDesc', v),
              errore: mostra('intolleranzeDesc'),
            }}
          />
        </View>

        <View style={styles.sezione}>
          <Text style={styles.sezioneTitolo} accessibilityRole="header">
            Emozioni
          </Text>
          <Domanda
            testo="Quanto hai vissuto queste emozioni nell’ultimo anno?"
            nota="Dai un voto da 1 (per niente) a 10 (enormemente)."
          />
          {EMOZIONI.map(({ chiave, etichetta }) => (
            <ScalaDaUnoADieci
              key={chiave}
              etichetta={etichetta}
              valore={modulo[chiave] as number | null}
              onChange={(v) => imposta(chiave, v as never)}
              errore={mostra(chiave as keyof typeof errori)}
            />
          ))}
        </View>

        <Errore
          visibile={tentato && Object.values(errori).some(Boolean)}
          testo="Mancano alcune risposte: completa le domande indicate sopra."
        />
        <TouchableOpacity
          style={[styles.bottone, salvando && styles.bottoneOccupato]}
          onPress={() => void salva()}
          disabled={salvando}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityState={{ busy: salvando, disabled: salvando }}
        >
          {salvando ? (
            <ActivityIndicator size="small" color={theme.onPrimary} />
          ) : (
            <Text style={styles.bottoneTesto}>Salva l’anamnesi</Text>
          )}
        </TouchableOpacity>
      </FormScrollLayout>
    </ContentScreenLayout>
  );
}

const makeStyles = (theme: AppTheme) =>
  StyleSheet.create({
    centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    scroll: { paddingBottom: 32, rowGap: 16 },
    // flexGrow e non flex: se il contenuto supera lo schermo la pagina scorre.
    scrollCentro: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      gap: 16,
    },
    bloccoContenuto: { width: '100%', maxWidth: 480, alignItems: 'center', gap: 16 },
    cerchio: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: theme.border,
    },
    bloccoTitolo: {
      fontFamily: GraphitFonts.GraphitBold,
      fontSize: 20,
      textAlign: 'center',
      color: colors.text,
    },
    testoCentrato: {
      fontFamily: GraphitFonts.GraphitRegular,
      fontSize: 16,
      lineHeight: 24,
      textAlign: 'center',
      color: colors.text,
    },
    intro: {
      backgroundColor: theme.primary,
      borderRadius: 20,
      paddingVertical: 12,
      paddingHorizontal: 16,
      gap: 4,
    },
    introTesto: {
      fontFamily: GraphitFonts.GraphitRegular,
      fontSize: 15,
      lineHeight: 21,
      color: '#363636',
    },
    introNota: {
      fontFamily: GraphitFonts.GraphitRegular,
      fontSize: 13,
      color: colors.textMuted,
    },
    sezione: {
      backgroundColor: theme.surface,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 16,
      gap: 20,
    },
    sezioneTitolo: {
      fontSize: 16,
      color: theme.secondary,
      fontFamily: GraphitFonts.GraphitMedium,
    },
    sezioneNota: {
      marginTop: -10,
      fontSize: 13,
      lineHeight: 18,
      color: colors.textMuted,
      fontFamily: GraphitFonts.GraphitRegular,
    },
    bottone: {
      alignSelf: 'stretch',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 48,
      paddingHorizontal: 15,
      paddingVertical: 12,
      borderRadius: 20,
      backgroundColor: theme.secondary,
    },
    bottoneOccupato: { opacity: 0.7 },
    bottoneTesto: {
      color: theme.onPrimary,
      fontFamily: GraphitFonts.GraphitBold,
      fontSize: 16,
      textAlign: 'center',
    },
    bottoneSecondario: {
      alignSelf: 'stretch',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 48,
      paddingHorizontal: 15,
      paddingVertical: 12,
      borderRadius: 20,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: theme.border,
    },
    bottoneSecondarioTesto: {
      color: theme.secondary,
      fontFamily: GraphitFonts.GraphitBold,
      fontSize: 16,
      textAlign: 'center',
    },
  });
