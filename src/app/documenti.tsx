import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import ContentScreenLayout from '@components/layouts/ContentScreenLayout';
import { colors, GraphitFonts } from '@/src/theme';
import { useTheme } from '@/src/contexts/ThemeContext';
import { AppTheme } from '@mr-types/theme.types';
import { useMieiDocumenti } from '@/src/hooks/core/useMieiDocumenti';
import { useRefreshOnFocus } from '@/src/hooks/core/useRefreshOnFocus';
import { useRefreshOnForeground } from '@/src/hooks/core/useRefreshOnForeground';
import { useLayoutStretto } from '@/src/hooks/core/useLayoutStretto';
import { useAuthStore } from '@/src/store/authStore';
import {
  EsitoRinvio,
  MioDocumento,
  rigaDelPercorso,
  rimandaMail,
  scaricaDocumento,
} from '@/src/lib/mieiDocumenti';

const ERRORE_CONNESSIONE = 'Controlla la connessione e riprova.';

function dataEstesa(iso: string | null): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const ETICHETTA_STATO: Record<MioDocumento['stato'], string> = {
  da_firmare: 'Da firmare',
  non_firmato: 'Non firmato',
  firmato: 'Firmato',
};

/**
 * Profilo → Documenti: i documenti che la palestra ha mandato da firmare e
 * quelli firmati. «Firma» rimanda la mail di DocuSeal con il link; la firma
 * avviene li', non nell'app. I firmati si scaricano in PDF.
 *
 * Il consenso dell'anamnesi, con il percorso «Consenso e anamnesi» acceso, e'
 * una riga a parte (rigaDelPercorso): «Firma» manda la mail con il link del
 * percorso web, dove si risponde alle domande dell'anamnesi e si firma un solo
 * documento con consenso e risposte. Nell'app l'anamnesi non si compila; il
 * PDF firmato, con le risposte, si scarica da qui.
 *
 * Accessibilita': niente animazioni, niente altezze fisse sui riquadri con
 * testo, tutto in uno scroll con flexGrow; con layout stretto (testo grande o
 * zoom) le icone decorative spariscono e i titoli vanno a capo interi.
 */
export default function DocumentiScreen() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const router = useRouter();
  const stretto = useLayoutStretto();
  const { data, loading, refreshing, error, refetch, refresh } = useMieiDocumenti();
  const [inCorso, setInCorso] = useState<string | null>(null);
  const idUtente = useAuthStore((s) => s.session?.user?.id ?? null);

  useRefreshOnFocus(refresh);
  // Dopo la firma nel browser si torna qui: la lista va riletta.
  useRefreshOnForeground(refresh);

  const daFirmare = data.filter((d) => d.stato !== 'firmato');
  const firmati = data.filter((d) => d.stato === 'firmato');

  // Riga del percorso: la mail porta al percorso web (domande e firma), non a
  // un documento di DocuSeal; l'indirizzo non arriva dal server.
  const esitoPercorso = (esito: EsitoRinvio['esito']) => {
    switch (esito) {
      case 'inviata':
        Alert.alert(
          'Ti abbiamo mandato la mail',
          'Controlla la posta, anche nella cartella spam. Apri la mail e tocca il link: rispondi alle domande dell’anamnesi e firmi il consenso, in pochi minuti.',
        );
        break;
      case 'appena_inviata':
        Alert.alert(
          'Mail già inviata',
          'Ti abbiamo appena mandato la mail con il link. Controlla la posta, anche nella cartella spam. Se non arriva, riprova tra un minuto.',
        );
        break;
      case 'gia_firmato':
        Alert.alert('Consenso già firmato', 'Lo trovi tra i documenti firmati.');
        refresh();
        break;
      case 'non_piu_firmabile':
        Alert.alert(
          'Non riusciamo a mandarti la mail',
          'Scrivi alla tua palestra: ti aiuterà a rispondere alle domande e a firmare il consenso.',
        );
        refresh();
        break;
    }
  };

  const firma = async (documento: MioDocumento) => {
    setInCorso(documento.id);
    try {
      const { esito } = await rimandaMail(documento.id);
      if (rigaDelPercorso(documento, idUtente)) {
        esitoPercorso(esito);
        return;
      }
      const indirizzo = documento.email_destinatario
        ? `all’indirizzo ${documento.email_destinatario}`
        : 'al tuo indirizzo email';
      switch (esito) {
        case 'inviata':
          Alert.alert(
            'Ti abbiamo mandato la mail',
            `La trovi ${indirizzo}. Aprila e tocca il link per leggere e firmare il documento. Se non la vedi, guarda anche nella posta indesiderata.`,
          );
          break;
        case 'appena_inviata':
          Alert.alert(
            'Mail già inviata',
            `Ti abbiamo appena mandato la mail ${indirizzo}. Controlla la posta, anche quella indesiderata. Se non arriva, riprova tra un minuto.`,
          );
          break;
        case 'gia_firmato':
          Alert.alert('Documento già firmato', 'Lo trovi tra i documenti firmati.');
          refresh();
          break;
        case 'non_piu_firmabile':
          Alert.alert(
            'Il documento non si può più firmare',
            'Chiedi alla tua palestra di mandartelo di nuovo.',
          );
          refresh();
          break;
      }
    } catch (err) {
      if (__DEV__) console.error('[documenti] rinvio', err);
      Alert.alert('Errore', `Non è stato possibile mandare la mail. ${ERRORE_CONNESSIONE}`);
    } finally {
      setInCorso(null);
    }
  };

  const scarica = async (documento: MioDocumento) => {
    setInCorso(documento.id);
    try {
      const esito = await scaricaDocumento(documento);
      if (esito === 'salvato') {
        Alert.alert('Download completato', 'Il documento è stato scaricato nell’app.');
      }
    } catch (err) {
      if (__DEV__) console.error('[documenti] scarica', err);
      Alert.alert('Errore', `Non è stato possibile scaricare il documento. ${ERRORE_CONNESSIONE}`);
    } finally {
      setInCorso(null);
    }
  };

  const renderDocumento = (documento: MioDocumento) => {
    const occupato = inCorso === documento.id;
    const inviato = dataEstesa(documento.inviato_il);
    const scade = dataEstesa(documento.scade_il);
    const firmato = dataEstesa(documento.firmato_il);
    const titolo = documento.titolo || 'Documento';
    const percorso = rigaDelPercorso(documento, idUtente);

    let dettaglio: string | null = null;
    if (documento.stato === 'firmato' && firmato) {
      dettaglio =
        documento.canale === 'carta' ? `Firmato su carta il ${firmato}` : `Firmato il ${firmato}`;
    } else if (documento.stato === 'da_firmare') {
      dettaglio = [inviato && `Inviato il ${inviato}`, scade && `da firmare entro il ${scade}`]
        .filter(Boolean)
        .join(', ');
    } else if (inviato) {
      dettaglio = `Inviato il ${inviato}`;
    }

    return (
      <View key={documento.id} style={styles.card}>
        <View style={styles.cardTesta}>
          {!stretto && (
            <View
              style={styles.iconBox}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
            >
              <MaterialIcons
                name={documento.stato === 'firmato' ? 'task' : 'draw'}
                size={24}
                color={theme.secondary}
              />
            </View>
          )}
          <View style={styles.cardTesti}>
            {/* Tetto 1,6: «comunicazione» in Graphit Bold a 16 pt x2 non sta nella
                card con lo zoom massimo e si spezzerebbe a meta'. */}
            <Text style={styles.cardTitolo} maxFontSizeMultiplier={1.6}>
              {titolo}
            </Text>
            <View style={styles.stato}>
              <Text style={styles.statoTesto}>{ETICHETTA_STATO[documento.stato]}</Text>
            </View>
          </View>
        </View>

        {!!dettaglio && <Text style={styles.dettaglio}>{dettaglio}</Text>}

        {documento.stato === 'da_firmare' && (
          <>
            <Text style={styles.spiegazione}>
              {percorso
                ? 'Tocca «Firma»: ti mandiamo una mail con un link. Dal link rispondi alle domande dell’anamnesi e firmi il consenso, in pochi minuti, anche dal telefono.'
                : 'Tocca «Firma»: ti mandiamo una mail con il link per leggere e firmare il documento.'}
            </Text>
            <TouchableOpacity
              style={[styles.bottone, occupato && styles.bottoneOccupato]}
              onPress={() => void firma(documento)}
              disabled={inCorso !== null}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel={`Firma ${titolo}`}
              accessibilityHint={
                percorso
                  ? 'Ti mandiamo una mail con il link per rispondere alle domande e firmare'
                  : 'Ti mandiamo una mail con il link per firmare'
              }
              accessibilityState={{ busy: occupato, disabled: inCorso !== null }}
            >
              {occupato ? (
                <ActivityIndicator size="small" color={theme.onPrimary} />
              ) : (
                <Text style={styles.bottoneTesto}>Firma</Text>
              )}
            </TouchableOpacity>
          </>
        )}

        {documento.stato === 'non_firmato' && (
          <>
            <Text style={styles.spiegazione}>
              Il link per firmare non è più valido. Chiedi alla tua palestra di mandarti di nuovo il
              documento.
            </Text>
            <TouchableOpacity
              style={styles.bottoneSecondario}
              onPress={() => router.push('/(chat)/chat')}
              activeOpacity={0.85}
              accessibilityRole="button"
            >
              <Text style={styles.bottoneSecondarioTesto}>Scrivi alla palestra</Text>
            </TouchableOpacity>
          </>
        )}

        {documento.stato === 'firmato' && documento.file_disponibile && (
          <TouchableOpacity
            style={[styles.bottoneSecondario, occupato && styles.bottoneOccupato]}
            onPress={() => void scarica(documento)}
            disabled={inCorso !== null}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel={`Scarica ${titolo}`}
            accessibilityState={{ busy: occupato, disabled: inCorso !== null }}
          >
            {occupato ? (
              <ActivityIndicator size="small" color={theme.secondary} />
            ) : (
              <View style={styles.bottoneRiga}>
                <MaterialIcons
                  name="download"
                  size={20}
                  color={theme.secondary}
                  accessibilityElementsHidden
                  importantForAccessibility="no-hide-descendants"
                />
                <Text style={styles.bottoneSecondarioTesto}>Scarica il PDF</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const sezione = (titolo: string, documenti: MioDocumento[]) =>
    documenti.length > 0 && (
      <View style={styles.sezione}>
        <Text style={styles.sezioneTitolo} accessibilityRole="header">
          {titolo}
        </Text>
        <View style={styles.lista}>{documenti.map(renderDocumento)}</View>
      </View>
    );

  return (
    <ContentScreenLayout title="Documenti">
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={theme.accent} />
        }
      >
        {loading && !refreshing ? (
          <View style={styles.centro}>
            <ActivityIndicator size="small" color={theme.accent} />
          </View>
        ) : error ? (
          // Una lettura fallita non e' «nessun documento»: lo si dice e si riprova.
          <View style={styles.sezione}>
            <Text style={styles.messaggio}>Non è stato possibile caricare i documenti.</Text>
            <TouchableOpacity
              style={styles.bottoneSecondario}
              onPress={refetch}
              activeOpacity={0.85}
              accessibilityRole="button"
            >
              <Text style={styles.bottoneSecondarioTesto}>Riprova</Text>
            </TouchableOpacity>
          </View>
        ) : data.length === 0 ? (
          <View style={styles.sezione}>
            <Text style={styles.messaggioTitolo} accessibilityRole="header">
              Nessun documento
            </Text>
            <Text style={styles.messaggio}>
              Quando la tua palestra ti manda un documento da firmare, lo trovi qui. Ti avvisiamo
              anche con una notifica.
            </Text>
          </View>
        ) : (
          <>
            {sezione('Da firmare', daFirmare)}
            {sezione('Firmati', firmati)}
          </>
        )}
      </ScrollView>
    </ContentScreenLayout>
  );
}

const makeStyles = (theme: AppTheme) =>
  StyleSheet.create({
    // flexGrow e non flex: con testo al 200% e zoom la pagina deve scorrere.
    scroll: { flexGrow: 1, paddingBottom: 24, rowGap: 20 },
    centro: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
    sezione: {
      padding: 10,
      borderRadius: 30,
      backgroundColor: theme.surface,
      borderWidth: 1,
      borderColor: theme.border,
      gap: 16,
    },
    sezioneTitolo: {
      fontSize: 16,
      color: theme.secondary,
      fontFamily: GraphitFonts.GraphitMedium,
      marginTop: 4,
      marginLeft: 6,
    },
    lista: { gap: 10 },
    card: {
      backgroundColor: theme.border,
      borderRadius: 16,
      padding: 16,
      gap: 12,
    },
    cardTesta: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
    iconBox: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: theme.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardTesti: { flex: 1, flexShrink: 1, gap: 8 },
    cardTitolo: {
      fontSize: 16,
      color: '#1E1E1E',
      fontFamily: GraphitFonts.GraphitBold,
    },
    stato: {
      alignSelf: 'flex-start',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 999,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: theme.secondary,
    },
    statoTesto: {
      fontSize: 13,
      color: theme.secondary,
      fontFamily: GraphitFonts.GraphitMedium,
    },
    dettaglio: {
      fontSize: 14,
      color: '#565656',
      fontFamily: GraphitFonts.GraphitRegular,
    },
    spiegazione: {
      fontSize: 14,
      lineHeight: 20,
      color: colors.text,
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
    bottoneRiga: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    bottoneSecondarioTesto: {
      color: theme.secondary,
      fontFamily: GraphitFonts.GraphitBold,
      fontSize: 16,
      textAlign: 'center',
    },
    messaggioTitolo: {
      fontSize: 16,
      color: colors.text,
      fontFamily: GraphitFonts.GraphitBold,
      marginTop: 4,
      marginHorizontal: 6,
    },
    messaggio: {
      fontSize: 15,
      lineHeight: 22,
      color: colors.text,
      fontFamily: GraphitFonts.GraphitRegular,
      marginHorizontal: 6,
    },
  });
