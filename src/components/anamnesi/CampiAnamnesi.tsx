import React, { useMemo } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors, GraphitFonts } from '@/src/theme';
import { useTheme } from '@/src/contexts/ThemeContext';
import { AppTheme } from '@mr-types/theme.types';

// Campi del modulo dell'anamnesi, nello stile dei questionari (survey).
//
// Accessibilita': nessuna altezza fissa sui riquadri con testo, scelte larghe
// almeno 44 punti che vanno a capo, ogni scelta e' un «radio» con lo stato
// selezionato, l'errore e' scritto (non solo colorato) e i campi di testo hanno
// come etichetta la domanda.

const ERRORE = 'Rispondi a questa domanda.';

function useStili() {
  const theme = useTheme();
  return useMemo(() => makeStyles(theme), [theme]);
}

export function Domanda({ testo, nota }: { testo: string; nota?: string }) {
  const styles = useStili();
  return (
    <View style={styles.domandaTesti}>
      <Text style={styles.domanda}>{testo}</Text>
      {!!nota && <Text style={styles.nota}>{nota}</Text>}
    </View>
  );
}

export function Errore({ visibile, testo = ERRORE }: { visibile: boolean; testo?: string }) {
  const styles = useStili();
  if (!visibile) return null;
  return (
    <Text style={styles.errore} accessibilityLiveRegion="polite">
      {testo}
    </Text>
  );
}

type CampoTestoProps = {
  etichetta: string;
  valore: string;
  onChange: (v: string) => void;
  numerico?: boolean;
  unita?: string;
  errore?: boolean;
  testoErrore?: string;
  multilinea?: boolean;
  segnaposto?: string;
};

export function CampoTesto({
  etichetta,
  valore,
  onChange,
  numerico,
  unita,
  errore,
  testoErrore,
  multilinea,
  segnaposto,
}: CampoTestoProps) {
  const theme = useTheme();
  const styles = useStili();
  return (
    <View style={styles.campo}>
      <Text style={styles.domanda}>{etichetta}</Text>
      <View style={styles.campoRiga}>
        <TextInput
          style={[
            styles.input,
            multilinea && styles.inputMultilinea,
            numerico && styles.inputNumerico,
            errore && styles.inputErrore,
          ]}
          value={valore}
          onChangeText={onChange}
          keyboardType={numerico ? 'decimal-pad' : 'default'}
          multiline={multilinea}
          maxLength={numerico ? 6 : 2000}
          placeholder={segnaposto}
          placeholderTextColor={colors.textPlaceholder}
          accessibilityLabel={unita ? `${etichetta}, in ${unita}` : etichetta}
          selectionColor={theme.secondary}
        />
        {!!unita && <Text style={styles.unita}>{unita}</Text>}
      </View>
      <Errore visibile={!!errore} testo={testoErrore} />
    </View>
  );
}

type SceltaProps = {
  etichetta: string;
  selezionata: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
};

function Scelta({ etichetta, selezionata, onPress, accessibilityLabel }: SceltaProps) {
  const styles = useStili();
  return (
    <TouchableOpacity
      style={[styles.scelta, selezionata && styles.sceltaSelezionata]}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="radio"
      accessibilityState={{ selected: selezionata, checked: selezionata }}
      accessibilityLabel={accessibilityLabel ?? etichetta}
    >
      <View
        style={[styles.pallino, selezionata && styles.pallinoSelezionato]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      />
      <Text style={[styles.sceltaTesto, selezionata && styles.sceltaTestoSelezionato]}>
        {etichetta}
      </Text>
    </TouchableOpacity>
  );
}

type SiNoProps = {
  domanda: string;
  nota?: string;
  valore: boolean | null;
  onChange: (v: boolean) => void;
  errore?: boolean;
  /** Se c'e', con «Sì» compare il campo per specificare. */
  dettaglio?: {
    etichetta: string;
    valore: string;
    onChange: (v: string) => void;
    errore?: boolean;
  };
};

export function DomandaSiNo({ domanda, nota, valore, onChange, errore, dettaglio }: SiNoProps) {
  const styles = useStili();
  return (
    <View style={styles.blocco}>
      <Domanda testo={domanda} nota={nota} />
      <View style={styles.scelte} accessibilityRole="radiogroup" accessibilityLabel={domanda}>
        <Scelta etichetta="Sì" selezionata={valore === true} onPress={() => onChange(true)} />
        <Scelta etichetta="No" selezionata={valore === false} onPress={() => onChange(false)} />
      </View>
      <Errore visibile={!!errore} />
      {valore === true && dettaglio && (
        <CampoTesto
          etichetta={dettaglio.etichetta}
          valore={dettaglio.valore}
          onChange={dettaglio.onChange}
          multilinea
          errore={dettaglio.errore}
          testoErrore="Scrivi la risposta."
        />
      )}
    </View>
  );
}

export function ScalaDaUnoADieci({
  etichetta,
  valore,
  onChange,
  errore,
}: {
  etichetta: string;
  valore: number | null;
  onChange: (v: number) => void;
  errore?: boolean;
}) {
  const styles = useStili();
  return (
    <View style={styles.blocco}>
      <Text style={styles.domandaForte}>{etichetta}</Text>
      <View style={styles.scala} accessibilityRole="radiogroup" accessibilityLabel={etichetta}>
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
          const selezionato = valore === n;
          return (
            <TouchableOpacity
              key={n}
              style={[styles.voto, selezionato && styles.votoSelezionato]}
              onPress={() => onChange(n)}
              activeOpacity={0.85}
              accessibilityRole="radio"
              accessibilityState={{ selected: selezionato, checked: selezionato }}
              accessibilityLabel={`${etichetta}: ${n} su 10`}
            >
              <Text
                style={[styles.votoTesto, selezionato && styles.votoTestoSelezionato]}
                maxFontSizeMultiplier={1.6}
              >
                {n}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Errore visibile={!!errore} />
    </View>
  );
}

const makeStyles = (theme: AppTheme) =>
  StyleSheet.create({
    blocco: { gap: 10 },
    domandaTesti: { gap: 4 },
    domanda: {
      fontSize: 15,
      lineHeight: 21,
      color: '#363636',
      fontFamily: GraphitFonts.GraphitRegular,
    },
    domandaForte: {
      fontSize: 15,
      lineHeight: 21,
      color: '#363636',
      fontFamily: GraphitFonts.GraphitBold,
    },
    nota: {
      fontSize: 13,
      lineHeight: 18,
      color: colors.textMuted,
      fontFamily: GraphitFonts.GraphitRegular,
    },
    errore: {
      fontSize: 13,
      color: '#D00000',
      fontFamily: GraphitFonts.GraphitMedium,
    },
    campo: { gap: 8 },
    campoRiga: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
    input: {
      flexGrow: 1,
      flexShrink: 1,
      minWidth: 0,
      minHeight: 48,
      backgroundColor: '#FFFFFF',
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontFamily: GraphitFonts.GraphitRegular,
      fontSize: 15,
      color: '#363636',
    },
    inputMultilinea: { minHeight: 88, textAlignVertical: 'top' },
    inputNumerico: { flexGrow: 0, minWidth: 110 },
    inputErrore: { borderColor: '#D00000' },
    unita: {
      fontSize: 15,
      color: colors.textMuted,
      fontFamily: GraphitFonts.GraphitRegular,
    },
    scelte: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    scelta: {
      flexGrow: 1,
      flexBasis: 100,
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 48,
      paddingVertical: 10,
      paddingHorizontal: 12,
      backgroundColor: '#FFFFFF',
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 12,
      gap: 10,
    },
    sceltaSelezionata: { backgroundColor: theme.surface, borderColor: theme.secondary },
    pallino: {
      width: 18,
      height: 18,
      borderRadius: 9,
      borderWidth: 2,
      borderColor: colors.textPlaceholder,
    },
    pallinoSelezionato: { borderColor: theme.secondary, backgroundColor: theme.secondary },
    sceltaTesto: {
      flexShrink: 1,
      fontSize: 15,
      color: '#545454',
      fontFamily: GraphitFonts.GraphitRegular,
    },
    sceltaTestoSelezionato: { color: theme.secondary, fontFamily: GraphitFonts.GraphitBold },
    scala: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    // Cinque per riga (16% + gap): due righe ordinate 1-5 e 6-10; con testo
    // grande e zoom minWidth li manda a capo senza tagliarli.
    voto: {
      flexGrow: 1,
      flexBasis: '16%',
      minWidth: 44,
      minHeight: 44,
      paddingHorizontal: 6,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#FFFFFF',
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 12,
    },
    votoSelezionato: { backgroundColor: theme.secondary, borderColor: theme.secondary },
    votoTesto: {
      fontSize: 15,
      color: '#545454',
      fontFamily: GraphitFonts.GraphitMedium,
    },
    votoTestoSelezionato: { color: theme.onPrimary, fontFamily: GraphitFonts.GraphitBold },
  });
