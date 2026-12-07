import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, GraphitFonts } from '@/src/theme';
import { useTheme } from '@/src/contexts/ThemeContext';
import { useUser } from '@/src/contexts/UserContext';
import { useMieiDocumenti } from '@/src/hooks/core/useMieiDocumenti';
import { useRefreshOnFocus } from '@/src/hooks/core/useRefreshOnFocus';
import { useRefreshOnForeground } from '@/src/hooks/core/useRefreshOnForeground';
import { AppTheme } from '@mr-types/theme.types';

/**
 * Profilo → Documenti: una riga verso i documenti da firmare e firmati, con il
 * numero di quelli da firmare. L'anamnesi non si compila nell'app: le domande
 * si rispondono nel percorso web che arriva per mail e le risposte stanno nel
 * documento firmato. Solo per i clienti, aperta anche senza abbonamento (come
 * il resto del Profilo). Il numero dei documenti da firmare sta anche
 * nell'etichetta per i lettori di schermo.
 */
export default function AreaPersonaleSection() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const router = useRouter();
  const { me } = useUser();
  const isClient = me?.role === 'client';
  const { data, refresh } = useMieiDocumenti(isClient);

  useRefreshOnFocus(refresh);
  useRefreshOnForeground(refresh);

  if (!isClient) return null;

  const daFirmare = data.filter((d) => d.stato === 'da_firmare').length;
  const suggerimento =
    daFirmare === 1
      ? '1 documento da firmare'
      : daFirmare > 1
        ? `${daFirmare} documenti da firmare`
        : 'Documenti da firmare e firmati';

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle} accessibilityRole="header">
        Documenti
      </Text>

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
