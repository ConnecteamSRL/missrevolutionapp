import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, GraphitFonts } from '@/src/theme';
import { useTheme } from '@/src/contexts/ThemeContext';
import { useUser } from '@/src/contexts/UserContext';
import { useMieiDocumenti } from '@/src/hooks/core/useMieiDocumenti';
import { useRefreshOnFocus } from '@/src/hooks/core/useRefreshOnFocus';
import { useMiaAnamnesi } from '@/src/hooks/core/useMiaAnamnesi';
import { AppTheme } from '@mr-types/theme.types';

/**
 * Profilo → Documenti e anamnesi: i documenti da firmare e firmati, e
 * l'anamnesi che si compila dopo aver firmato il consenso. Solo per i clienti,
 * aperta anche senza abbonamento (come il resto del Profilo). Numero dei
 * documenti da firmare e stato dell'anamnesi stanno anche nelle etichette per
 * i lettori di schermo.
 */
export default function AreaPersonaleSection() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const router = useRouter();
  const { me } = useUser();
  const isClient = me?.role === 'client';
  const { data, refresh } = useMieiDocumenti(isClient);
  const { data: anamnesi, refresh: refreshAnamnesi } = useMiaAnamnesi(isClient);

  useRefreshOnFocus(() => {
    refresh();
    refreshAnamnesi();
  });

  if (!isClient) return null;

  const statoAnamnesi = !anamnesi
    ? 'La tua anamnesi'
    : !anamnesi.consenso
      ? 'Si compila dopo aver firmato il consenso'
      : anamnesi.anamnesi?.updated_by_client_at
        ? 'Compilata, puoi aggiornarla'
        : 'Da compilare';
  const anamnesiDaCompilare = !!anamnesi?.consenso && !anamnesi.anamnesi?.updated_by_client_at;

  const daFirmare = data.filter((d) => d.stato === 'da_firmare').length;
  const suggerimento =
    daFirmare === 1
      ? '1 documento da firmare'
      : daFirmare > 1
        ? `${daFirmare} documenti da firmare`
        : 'Documenti da firmare e firmati';

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Documenti e anamnesi</Text>

      <View style={styles.list}>
        <TouchableOpacity
          style={styles.row}
          onPress={() => router.push('/documenti')}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={`I miei documenti, ${suggerimento.toLowerCase()}`}
        >
          <MaterialIcons
            name="folder-shared"
            size={22}
            color={theme.secondary}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
          <View style={styles.rowTexts}>
            <Text style={styles.rowLabel}>I miei documenti</Text>
            <Text style={[styles.rowHint, daFirmare > 0 && styles.rowHintEvidenza]}>
              {suggerimento}
            </Text>
          </View>
          {daFirmare > 0 && (
            <View
              style={styles.contatore}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
            >
              <Text style={styles.contatoreTesto} maxFontSizeMultiplier={1.3}>
                {daFirmare}
              </Text>
            </View>
          )}
          <MaterialIcons
            name="chevron-right"
            size={22}
            color={colors.textMuted}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.row}
          onPress={() => router.push('/anamnesi')}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={`Anamnesi, ${statoAnamnesi.toLowerCase()}`}
        >
          <MaterialIcons
            name="medical-information"
            size={22}
            color={theme.secondary}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
          <View style={styles.rowTexts}>
            <Text style={styles.rowLabel}>Anamnesi</Text>
            <Text style={[styles.rowHint, anamnesiDaCompilare && styles.rowHintEvidenza]}>
              {statoAnamnesi}
            </Text>
          </View>
          <MaterialIcons
            name="chevron-right"
            size={22}
            color={colors.textMuted}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const makeStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      padding: 10,
      borderRadius: 30,
      backgroundColor: theme.surface,
      borderWidth: 1,
      borderColor: theme.border,
      gap: 16,
    },
    sectionTitle: {
      fontSize: 16,
      color: theme.secondary,
      fontFamily: GraphitFonts.GraphitMedium,
      marginTop: 4,
      marginLeft: 6,
    },
    list: {
      gap: 10,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      minHeight: 56,
      paddingHorizontal: 16,
      paddingVertical: 10,
      backgroundColor: theme.border,
      borderRadius: 16,
    },
    rowTexts: {
      flex: 1,
      gap: 2,
    },
    rowLabel: {
      fontSize: 16,
      color: '#1E1E1E',
      fontFamily: GraphitFonts.GraphitRegular,
    },
    rowHint: {
      fontSize: 12,
      color: colors.textMuted,
      fontFamily: GraphitFonts.GraphitRegular,
    },
    rowHintEvidenza: {
      color: theme.secondary,
      fontFamily: GraphitFonts.GraphitMedium,
    },
    // Cerchio con il numero: minWidth e non width, il numero cresce con il testo.
    contatore: {
      minWidth: 24,
      paddingHorizontal: 7,
      paddingVertical: 2,
      borderRadius: 999,
      backgroundColor: theme.secondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    contatoreTesto: {
      fontSize: 13,
      color: theme.onPrimary,
      fontFamily: GraphitFonts.GraphitBold,
    },
  });
