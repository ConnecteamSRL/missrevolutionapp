export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '14.1';
  };
  public: {
    Tables: {
      ai_assistant_logs: {
        Row: {
          domanda: string;
          foto: number;
          giorno: string;
          id: number;
          latenza_ms: number | null;
          modello: string | null;
          riferimento: string | null;
          rinvio_gruppo: boolean;
          risposta: string;
          segnalata_il: string | null;
        };
        Insert: {
          domanda: string;
          foto?: number;
          giorno?: string;
          id?: never;
          latenza_ms?: number | null;
          modello?: string | null;
          riferimento?: string | null;
          rinvio_gruppo?: boolean;
          risposta: string;
          segnalata_il?: string | null;
        };
        Update: {
          domanda?: string;
          foto?: number;
          giorno?: string;
          id?: never;
          latenza_ms?: number | null;
          modello?: string | null;
          riferimento?: string | null;
          rinvio_gruppo?: boolean;
          risposta?: string;
          segnalata_il?: string | null;
        };
        Relationships: [];
      };
      app_config: {
        Row: {
          banner_key: string | null;
          banner_key_male: string | null;
          faq_benvenuto: string | null;
          feature_flags: Json | null;
          id: number;
          latest_version: string;
          maintenance_message: string | null;
          maintenance_mode: boolean | null;
          min_supported_version: string;
          privacy_policy_html: string | null;
          privacy_policy_url: string | null;
          store_url_android: string | null;
          store_url_ios: string | null;
          support_email: string | null;
          terms_html: string | null;
          theme_female_id: string | null;
          theme_male_id: string | null;
          updated_at: string | null;
        };
        Insert: {
          banner_key?: string | null;
          banner_key_male?: string | null;
          faq_benvenuto?: string | null;
          feature_flags?: Json | null;
          id?: number;
          latest_version?: string;
          maintenance_message?: string | null;
          maintenance_mode?: boolean | null;
          min_supported_version?: string;
          privacy_policy_html?: string | null;
          privacy_policy_url?: string | null;
          store_url_android?: string | null;
          store_url_ios?: string | null;
          support_email?: string | null;
          terms_html?: string | null;
          theme_female_id?: string | null;
          theme_male_id?: string | null;
          updated_at?: string | null;
        };
        Update: {
          banner_key?: string | null;
          banner_key_male?: string | null;
          faq_benvenuto?: string | null;
          feature_flags?: Json | null;
          id?: number;
          latest_version?: string;
          maintenance_message?: string | null;
          maintenance_mode?: boolean | null;
          min_supported_version?: string;
          privacy_policy_html?: string | null;
          privacy_policy_url?: string | null;
          store_url_android?: string | null;
          store_url_ios?: string | null;
          support_email?: string | null;
          terms_html?: string | null;
          theme_female_id?: string | null;
          theme_male_id?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_config_theme_female_id_fkey';
            columns: ['theme_female_id'];
            isOneToOne: false;
            referencedRelation: 'app_themes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'app_config_theme_male_id_fkey';
            columns: ['theme_male_id'];
            isOneToOne: false;
            referencedRelation: 'app_themes';
            referencedColumns: ['id'];
          },
        ];
      };
      app_themes: {
        Row: {
          accent_color: string;
          bg_gradient_end: string;
          bg_gradient_start: string;
          border_color: string;
          created_at: string;
          cta_gradients: Json;
          id: string;
          is_active: boolean;
          name: string;
          on_primary_color: string;
          primary_color: string;
          secondary_color: string;
          surface_color: string;
          tab_gradient_end: string;
          tab_gradient_start: string;
          updated_at: string;
        };
        Insert: {
          accent_color: string;
          bg_gradient_end: string;
          bg_gradient_start: string;
          border_color: string;
          created_at?: string;
          cta_gradients?: Json;
          id?: string;
          is_active?: boolean;
          name: string;
          on_primary_color: string;
          primary_color: string;
          secondary_color: string;
          surface_color: string;
          tab_gradient_end: string;
          tab_gradient_start: string;
          updated_at?: string;
        };
        Update: {
          accent_color?: string;
          bg_gradient_end?: string;
          bg_gradient_start?: string;
          border_color?: string;
          created_at?: string;
          cta_gradients?: Json;
          id?: string;
          is_active?: boolean;
          name?: string;
          on_primary_color?: string;
          primary_color?: string;
          secondary_color?: string;
          surface_color?: string;
          tab_gradient_end?: string;
          tab_gradient_start?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      app_users: {
        Row: {
          abbonamento_attivo: boolean;
          address_line1: string | null;
          address_line2: string | null;
          app_role: Database['public']['Enums']['app_role'];
          avatar_key: string | null;
          birth_date: string | null;
          city: string | null;
          coach_id: string | null;
          commercial_id: string | null;
          created_at: string;
          cura_started_at: string | null;
          current_objective: Database['public']['Enums']['fitness_objective'] | null;
          first_name: string | null;
          flow_deadline_at: string | null;
          flow_status: Database['public']['Enums']['flow_status_enum'];
          gender: Database['public']['Enums']['gender_enum'] | null;
          gym_id: string | null;
          id: string;
          is_active: boolean;
          is_coach: boolean;
          is_commercial: boolean;
          last_checkup_at: string | null;
          last_name: string | null;
          nascondi_allenamenti: boolean;
          nascondi_diete: boolean;
          phone_number: string | null;
          postal_code: string | null;
          primary_email: string;
          program_status: Database['public']['Enums']['user_program_status'];
          region: string | null;
          training_started_at: string | null;
          updated_at: string;
          vede_tutte_le_palestre: boolean;
        };
        Insert: {
          abbonamento_attivo?: boolean;
          address_line1?: string | null;
          address_line2?: string | null;
          app_role?: Database['public']['Enums']['app_role'];
          avatar_key?: string | null;
          birth_date?: string | null;
          city?: string | null;
          coach_id?: string | null;
          commercial_id?: string | null;
          created_at?: string;
          cura_started_at?: string | null;
          current_objective?: Database['public']['Enums']['fitness_objective'] | null;
          first_name?: string | null;
          flow_deadline_at?: string | null;
          flow_status?: Database['public']['Enums']['flow_status_enum'];
          gender?: Database['public']['Enums']['gender_enum'] | null;
          gym_id?: string | null;
          id: string;
          is_active?: boolean;
          is_coach?: boolean;
          is_commercial?: boolean;
          last_checkup_at?: string | null;
          last_name?: string | null;
          nascondi_allenamenti?: boolean;
          nascondi_diete?: boolean;
          phone_number?: string | null;
          postal_code?: string | null;
          primary_email: string;
          program_status?: Database['public']['Enums']['user_program_status'];
          region?: string | null;
          training_started_at?: string | null;
          updated_at?: string;
          vede_tutte_le_palestre?: boolean;
        };
        Update: {
          abbonamento_attivo?: boolean;
          address_line1?: string | null;
          address_line2?: string | null;
          app_role?: Database['public']['Enums']['app_role'];
          avatar_key?: string | null;
          birth_date?: string | null;
          city?: string | null;
          coach_id?: string | null;
          commercial_id?: string | null;
          created_at?: string;
          cura_started_at?: string | null;
          current_objective?: Database['public']['Enums']['fitness_objective'] | null;
          first_name?: string | null;
          flow_deadline_at?: string | null;
          flow_status?: Database['public']['Enums']['flow_status_enum'];
          gender?: Database['public']['Enums']['gender_enum'] | null;
          gym_id?: string | null;
          id?: string;
          is_active?: boolean;
          is_coach?: boolean;
          is_commercial?: boolean;
          last_checkup_at?: string | null;
          last_name?: string | null;
          nascondi_allenamenti?: boolean;
          nascondi_diete?: boolean;
          phone_number?: string | null;
          postal_code?: string | null;
          primary_email?: string;
          program_status?: Database['public']['Enums']['user_program_status'];
          region?: string | null;
          training_started_at?: string | null;
          updated_at?: string;
          vede_tutte_le_palestre?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_coach_id_fkey';
            columns: ['coach_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'app_users_coach_id_fkey';
            columns: ['coach_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'app_users_coach_id_fkey';
            columns: ['coach_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'app_users_commercial_id_fkey';
            columns: ['commercial_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'app_users_commercial_id_fkey';
            columns: ['commercial_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'app_users_commercial_id_fkey';
            columns: ['commercial_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      chat_conversations: {
        Row: {
          created_at: string;
          gym_id: string;
          id: string;
          last_message_at: string;
          last_message_preview: string | null;
          status: Database['public']['Enums']['conversation_status'];
          updated_at: string;
          user_avatar_key: string | null;
          user_email: string | null;
          user_first_name: string | null;
          user_id: string;
          user_last_name: string | null;
        };
        Insert: {
          created_at?: string;
          gym_id: string;
          id?: string;
          last_message_at?: string;
          last_message_preview?: string | null;
          status?: Database['public']['Enums']['conversation_status'];
          updated_at?: string;
          user_avatar_key?: string | null;
          user_email?: string | null;
          user_first_name?: string | null;
          user_id: string;
          user_last_name?: string | null;
        };
        Update: {
          created_at?: string;
          gym_id?: string;
          id?: string;
          last_message_at?: string;
          last_message_preview?: string | null;
          status?: Database['public']['Enums']['conversation_status'];
          updated_at?: string;
          user_avatar_key?: string | null;
          user_email?: string | null;
          user_first_name?: string | null;
          user_id?: string;
          user_last_name?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'chat_conversations_gym_id_fkey';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'chat_conversations_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'chat_conversations_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'chat_conversations_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      chat_messages: {
        Row: {
          content: string;
          conversation_id: string;
          created_at: string;
          id: string;
          read_at: string | null;
          sender_id: string | null;
          sender_type: Database['public']['Enums']['chat_sender_type'];
          updated_at: string;
        };
        Insert: {
          content: string;
          conversation_id: string;
          created_at?: string;
          id?: string;
          read_at?: string | null;
          sender_id?: string | null;
          sender_type: Database['public']['Enums']['chat_sender_type'];
          updated_at?: string;
        };
        Update: {
          content?: string;
          conversation_id?: string;
          created_at?: string;
          id?: string;
          read_at?: string | null;
          sender_id?: string | null;
          sender_type?: Database['public']['Enums']['chat_sender_type'];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'chat_messages_conversation_id_fkey';
            columns: ['conversation_id'];
            isOneToOne: false;
            referencedRelation: 'chat_conversations';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'chat_messages_sender_id_fkey';
            columns: ['sender_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'chat_messages_sender_id_fkey';
            columns: ['sender_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'chat_messages_sender_id_fkey';
            columns: ['sender_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      consensi: {
        Row: {
          azione: string;
          creato_il: string;
          documenti: Json | null;
          documento_id: string | null;
          finalita: string;
          id: number;
          origine: string;
          piattaforma: string | null;
          registrato_da: string | null;
          user_id: string;
          versione: string;
          versione_app: string | null;
        };
        Insert: {
          azione: string;
          creato_il?: string;
          documenti?: Json | null;
          documento_id?: string | null;
          finalita: string;
          id?: never;
          origine?: string;
          piattaforma?: string | null;
          registrato_da?: string | null;
          user_id?: string;
          versione: string;
          versione_app?: string | null;
        };
        Update: {
          azione?: string;
          creato_il?: string;
          documenti?: Json | null;
          documento_id?: string | null;
          finalita?: string;
          id?: never;
          origine?: string;
          piattaforma?: string | null;
          registrato_da?: string | null;
          user_id?: string;
          versione?: string;
          versione_app?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'consensi_documento_id_fkey';
            columns: ['documento_id'];
            isOneToOne: false;
            referencedRelation: 'documenti_firma';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'consensi_versione_finalita_fkey';
            columns: ['versione', 'finalita'];
            isOneToOne: false;
            referencedRelation: 'testi_consenso';
            referencedColumns: ['versione', 'finalita'];
          },
        ];
      };
      content_attachments: {
        Row: {
          created_at: string;
          diet_plan_id: string | null;
          display_name: string;
          id: string;
          object_path: string;
          recipe_id: string | null;
          sort_order: number;
          user_diet_assignment_id: string | null;
          user_recipe_assignment_id: string | null;
          user_workout_assignment_id: string | null;
          video_id: string | null;
          workout_plan_id: string | null;
        };
        Insert: {
          created_at?: string;
          diet_plan_id?: string | null;
          display_name: string;
          id?: string;
          object_path: string;
          recipe_id?: string | null;
          sort_order?: number;
          user_diet_assignment_id?: string | null;
          user_recipe_assignment_id?: string | null;
          user_workout_assignment_id?: string | null;
          video_id?: string | null;
          workout_plan_id?: string | null;
        };
        Update: {
          created_at?: string;
          diet_plan_id?: string | null;
          display_name?: string;
          id?: string;
          object_path?: string;
          recipe_id?: string | null;
          sort_order?: number;
          user_diet_assignment_id?: string | null;
          user_recipe_assignment_id?: string | null;
          user_workout_assignment_id?: string | null;
          video_id?: string | null;
          workout_plan_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'content_attachments_diet_plan_id_fkey';
            columns: ['diet_plan_id'];
            isOneToOne: false;
            referencedRelation: 'diet_plans';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_recipe_id_fkey';
            columns: ['recipe_id'];
            isOneToOne: false;
            referencedRelation: 'recipes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_recipe_id_fkey';
            columns: ['recipe_id'];
            isOneToOne: false;
            referencedRelation: 'v_my_recipes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_recipe_id_fkey';
            columns: ['recipe_id'];
            isOneToOne: false;
            referencedRelation: 'v_my_recipes_all_phases';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_user_diet_assignment_id_fkey';
            columns: ['user_diet_assignment_id'];
            isOneToOne: false;
            referencedRelation: 'user_diet_assignments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_user_diet_assignment_id_fkey';
            columns: ['user_diet_assignment_id'];
            isOneToOne: false;
            referencedRelation: 'v_my_diets';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_user_diet_assignment_id_fkey';
            columns: ['user_diet_assignment_id'];
            isOneToOne: false;
            referencedRelation: 'v_my_diets_all_phases';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_user_recipe_assignment_id_fkey';
            columns: ['user_recipe_assignment_id'];
            isOneToOne: false;
            referencedRelation: 'user_recipe_assignments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_user_workout_assignment_id_fkey';
            columns: ['user_workout_assignment_id'];
            isOneToOne: false;
            referencedRelation: 'user_workout_assignments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_user_workout_assignment_id_fkey';
            columns: ['user_workout_assignment_id'];
            isOneToOne: false;
            referencedRelation: 'v_my_workouts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_user_workout_assignment_id_fkey';
            columns: ['user_workout_assignment_id'];
            isOneToOne: false;
            referencedRelation: 'v_my_workouts_all_phases';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_video_id_fkey';
            columns: ['video_id'];
            isOneToOne: false;
            referencedRelation: 'videos';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'content_attachments_workout_plan_id_fkey';
            columns: ['workout_plan_id'];
            isOneToOne: false;
            referencedRelation: 'workout_plans';
            referencedColumns: ['id'];
          },
        ];
      };
      content_document_display_names: {
        Row: {
          created_at: string;
          display_name: string;
          object_path: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          display_name: string;
          object_path: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          display_name?: string;
          object_path?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      content_image_display_names: {
        Row: {
          created_at: string;
          display_name: string;
          object_path: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          display_name: string;
          object_path: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          display_name?: string;
          object_path?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      diet_plans: {
        Row: {
          created_at: string;
          description: string | null;
          html_content: string;
          id: string;
          is_active: boolean;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          html_content: string;
          id?: string;
          is_active?: boolean;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          html_content?: string;
          id?: string;
          is_active?: boolean;
          objective?: Database['public']['Enums']['fitness_objective'];
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      documenti_firma: {
        Row: {
          aggiornato_il: string;
          annullato_da: string | null;
          annullato_il: string | null;
          aperto_il: string | null;
          audit_conferma_originale: boolean | null;
          audit_path: string | null;
          audit_sha256: string | null;
          canale: string;
          consenso_id: number | null;
          creato_da: string | null;
          creato_il: string;
          dati: Json;
          docuseal_submission_id: number | null;
          docuseal_submitter_id: number | null;
          docuseal_template_id: number | null;
          email_destinatario: string | null;
          file_ricevuti: Json | null;
          firmato_il: string | null;
          firmato_path: string | null;
          firmato_sha256: string | null;
          firmato_su_carta_il: string | null;
          html_reso: string;
          html_sha256: string;
          id: string;
          inviato_il: string | null;
          mail_da_verificare: boolean;
          modello_id: string;
          modello_versione_id: string;
          motivo_annullamento: string | null;
          motivo_rifiuto: string | null;
          originale_path: string | null;
          originale_sha256: string | null;
          registrato_da: string | null;
          registrato_il: string | null;
          rifiutato_il: string | null;
          rinvii: number;
          rinvio_in_corso_dal: string | null;
          scade_il: string | null;
          scaduto_il: string | null;
          scansione_origine: string | null;
          scansione_pagine: number | null;
          scansione_path: string | null;
          scansione_sha256: string | null;
          stato: string;
          ultimo_rinvio_il: string | null;
          user_id: string;
        };
        Insert: {
          aggiornato_il?: string;
          annullato_da?: string | null;
          annullato_il?: string | null;
          aperto_il?: string | null;
          audit_conferma_originale?: boolean | null;
          audit_path?: string | null;
          audit_sha256?: string | null;
          canale?: string;
          consenso_id?: number | null;
          creato_da?: string | null;
          creato_il?: string;
          dati?: Json;
          docuseal_submission_id?: number | null;
          docuseal_submitter_id?: number | null;
          docuseal_template_id?: number | null;
          email_destinatario?: string | null;
          file_ricevuti?: Json | null;
          firmato_il?: string | null;
          firmato_path?: string | null;
          firmato_sha256?: string | null;
          firmato_su_carta_il?: string | null;
          html_reso: string;
          html_sha256: string;
          id?: string;
          inviato_il?: string | null;
          mail_da_verificare?: boolean;
          modello_id: string;
          modello_versione_id: string;
          motivo_annullamento?: string | null;
          motivo_rifiuto?: string | null;
          originale_path?: string | null;
          originale_sha256?: string | null;
          registrato_da?: string | null;
          registrato_il?: string | null;
          rifiutato_il?: string | null;
          rinvii?: number;
          rinvio_in_corso_dal?: string | null;
          scade_il?: string | null;
          scaduto_il?: string | null;
          scansione_origine?: string | null;
          scansione_pagine?: number | null;
          scansione_path?: string | null;
          scansione_sha256?: string | null;
          stato?: string;
          ultimo_rinvio_il?: string | null;
          user_id: string;
        };
        Update: {
          aggiornato_il?: string;
          annullato_da?: string | null;
          annullato_il?: string | null;
          aperto_il?: string | null;
          audit_conferma_originale?: boolean | null;
          audit_path?: string | null;
          audit_sha256?: string | null;
          canale?: string;
          consenso_id?: number | null;
          creato_da?: string | null;
          creato_il?: string;
          dati?: Json;
          docuseal_submission_id?: number | null;
          docuseal_submitter_id?: number | null;
          docuseal_template_id?: number | null;
          email_destinatario?: string | null;
          file_ricevuti?: Json | null;
          firmato_il?: string | null;
          firmato_path?: string | null;
          firmato_sha256?: string | null;
          firmato_su_carta_il?: string | null;
          html_reso?: string;
          html_sha256?: string;
          id?: string;
          inviato_il?: string | null;
          mail_da_verificare?: boolean;
          modello_id?: string;
          modello_versione_id?: string;
          motivo_annullamento?: string | null;
          motivo_rifiuto?: string | null;
          originale_path?: string | null;
          originale_sha256?: string | null;
          registrato_da?: string | null;
          registrato_il?: string | null;
          rifiutato_il?: string | null;
          rinvii?: number;
          rinvio_in_corso_dal?: string | null;
          scade_il?: string | null;
          scaduto_il?: string | null;
          scansione_origine?: string | null;
          scansione_pagine?: number | null;
          scansione_path?: string | null;
          scansione_sha256?: string | null;
          stato?: string;
          ultimo_rinvio_il?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'documenti_firma_consenso_id_fkey';
            columns: ['consenso_id'];
            isOneToOne: false;
            referencedRelation: 'consensi';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'documenti_firma_modello_id_fkey';
            columns: ['modello_id'];
            isOneToOne: false;
            referencedRelation: 'modelli_documento';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'documenti_firma_modello_versione_id_fkey';
            columns: ['modello_versione_id'];
            isOneToOne: false;
            referencedRelation: 'modelli_documento_versioni';
            referencedColumns: ['id'];
          },
        ];
      };
      documenti_firma_eventi: {
        Row: {
          attore: string | null;
          chiave: string | null;
          creato_il: string;
          dettagli: Json | null;
          documento_id: string | null;
          esito: string;
          id: number;
          origine: string;
          tipo: string;
        };
        Insert: {
          attore?: string | null;
          chiave?: string | null;
          creato_il?: string;
          dettagli?: Json | null;
          documento_id?: string | null;
          esito: string;
          id?: never;
          origine: string;
          tipo: string;
        };
        Update: {
          attore?: string | null;
          chiave?: string | null;
          creato_il?: string;
          dettagli?: Json | null;
          documento_id?: string | null;
          esito?: string;
          id?: never;
          origine?: string;
          tipo?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'documenti_firma_eventi_documento_id_fkey';
            columns: ['documento_id'];
            isOneToOne: false;
            referencedRelation: 'documenti_firma';
            referencedColumns: ['id'];
          },
        ];
      };
      documenti_legali: {
        Row: {
          html: string;
          id: number;
          pubblicato_il: string;
          tipo: string;
          versione: number;
        };
        Insert: {
          html: string;
          id?: never;
          pubblicato_il?: string;
          tipo: string;
          versione: number;
        };
        Update: {
          html?: string;
          id?: never;
          pubblicato_il?: string;
          tipo?: string;
          versione?: number;
        };
        Relationships: [];
      };
      faqs: {
        Row: {
          answer: string;
          created_at: string;
          id: string;
          is_active: boolean;
          position: number;
          question: string;
          updated_at: string;
          video_link: string | null;
        };
        Insert: {
          answer: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          position?: number;
          question: string;
          updated_at?: string;
          video_link?: string | null;
        };
        Update: {
          answer?: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          position?: number;
          question?: string;
          updated_at?: string;
          video_link?: string | null;
        };
        Relationships: [];
      };
      fitness_rules: {
        Row: {
          created_at: string;
          max_carbs_100g: number | null;
          max_carbs_serving: number | null;
          max_fat_100g: number | null;
          max_fat_serving: number | null;
          max_sugar_100g: number | null;
          min_protein_100g: number | null;
          min_protein_serving: number | null;
          objective: Database['public']['Enums']['fitness_objective'];
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          max_carbs_100g?: number | null;
          max_carbs_serving?: number | null;
          max_fat_100g?: number | null;
          max_fat_serving?: number | null;
          max_sugar_100g?: number | null;
          min_protein_100g?: number | null;
          min_protein_serving?: number | null;
          objective: Database['public']['Enums']['fitness_objective'];
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          max_carbs_100g?: number | null;
          max_carbs_serving?: number | null;
          max_fat_100g?: number | null;
          max_fat_serving?: number | null;
          max_sugar_100g?: number | null;
          min_protein_100g?: number | null;
          min_protein_serving?: number | null;
          objective?: Database['public']['Enums']['fitness_objective'];
          updated_at?: string;
        };
        Relationships: [];
      };
      gym_editorial_configs: {
        Row: {
          banner_key: string | null;
          created_at: string;
          gym_id: string;
          pinned_message_enabled: boolean;
          pinned_message_html: string | null;
          updated_at: string;
        };
        Insert: {
          banner_key?: string | null;
          created_at?: string;
          gym_id: string;
          pinned_message_enabled?: boolean;
          pinned_message_html?: string | null;
          updated_at?: string;
        };
        Update: {
          banner_key?: string | null;
          created_at?: string;
          gym_id?: string;
          pinned_message_enabled?: boolean;
          pinned_message_html?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'gym_editorial_configs_gym_id_fkey';
            columns: ['gym_id'];
            isOneToOne: true;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      gyms: {
        Row: {
          addr_line1: string | null;
          addr_line2: string | null;
          city: string | null;
          country_code: string | null;
          created_at: string;
          description: string | null;
          id: string;
          latitude: number | null;
          longitude: number | null;
          name: string;
          postal_code: string | null;
          province: string | null;
          slug: string;
          updated_at: string;
        };
        Insert: {
          addr_line1?: string | null;
          addr_line2?: string | null;
          city?: string | null;
          country_code?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          latitude?: number | null;
          longitude?: number | null;
          name: string;
          postal_code?: string | null;
          province?: string | null;
          slug: string;
          updated_at?: string;
        };
        Update: {
          addr_line1?: string | null;
          addr_line2?: string | null;
          city?: string | null;
          country_code?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          latitude?: number | null;
          longitude?: number | null;
          name?: string;
          postal_code?: string | null;
          province?: string | null;
          slug?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      impostazioni_documenti: {
        Row: {
          aggiornato_da: string | null;
          aggiornato_il: string;
          chiave: string;
          descrizione: string | null;
          etichetta: string;
          valore: string;
        };
        Insert: {
          aggiornato_da?: string | null;
          aggiornato_il?: string;
          chiave: string;
          descrizione?: string | null;
          etichetta: string;
          valore?: string;
        };
        Update: {
          aggiornato_da?: string | null;
          aggiornato_il?: string;
          chiave?: string;
          descrizione?: string | null;
          etichetta?: string;
          valore?: string;
        };
        Relationships: [];
      };
      medical_anamnesis: {
        Row: {
          anger_score: number | null;
          anxiety_score: number | null;
          availability_schedule: string | null;
          birth_place: string | null;
          created_at: string;
          food_allergies_desc: string | null;
          food_intolerances_desc: string | null;
          frequent_disorders: string[];
          frequent_disorders_desc: string | null;
          frequent_disorders_other_desc: string | null;
          hard_fat_loss_body_area: string | null;
          has_food_allergies: boolean;
          has_food_intolerances: boolean | null;
          has_frequent_disorders: boolean | null;
          has_medical_conditions: boolean;
          has_physical_limitations: boolean;
          has_thyroid_issues: boolean | null;
          height_cm: number | null;
          hyperactivity_score: number | null;
          id: string;
          medical_conditions_desc: string | null;
          medications_desc: string | null;
          menstrual_cycle: Database['public']['Enums']['menstrual_cycle_enum'] | null;
          perfectionism_score: number | null;
          physical_limitations_desc: string | null;
          primary_goal: Database['public']['Enums']['primary_goal_enum'] | null;
          sadness_score: number | null;
          sport_experience: string | null;
          takes_medications: boolean | null;
          thyroid_issues_desc: string | null;
          updated_at: string;
          updated_by_client_at: string | null;
          user_id: string;
          weight_at_20_kg: number | null;
          weight_current_kg: number | null;
        };
        Insert: {
          anger_score?: number | null;
          anxiety_score?: number | null;
          availability_schedule?: string | null;
          birth_place?: string | null;
          created_at?: string;
          food_allergies_desc?: string | null;
          food_intolerances_desc?: string | null;
          frequent_disorders?: string[];
          frequent_disorders_desc?: string | null;
          frequent_disorders_other_desc?: string | null;
          hard_fat_loss_body_area?: string | null;
          has_food_allergies?: boolean;
          has_food_intolerances?: boolean | null;
          has_frequent_disorders?: boolean | null;
          has_medical_conditions?: boolean;
          has_physical_limitations?: boolean;
          has_thyroid_issues?: boolean | null;
          height_cm?: number | null;
          hyperactivity_score?: number | null;
          id?: string;
          medical_conditions_desc?: string | null;
          medications_desc?: string | null;
          menstrual_cycle?: Database['public']['Enums']['menstrual_cycle_enum'] | null;
          perfectionism_score?: number | null;
          physical_limitations_desc?: string | null;
          primary_goal?: Database['public']['Enums']['primary_goal_enum'] | null;
          sadness_score?: number | null;
          sport_experience?: string | null;
          takes_medications?: boolean | null;
          thyroid_issues_desc?: string | null;
          updated_at?: string;
          updated_by_client_at?: string | null;
          user_id: string;
          weight_at_20_kg?: number | null;
          weight_current_kg?: number | null;
        };
        Update: {
          anger_score?: number | null;
          anxiety_score?: number | null;
          availability_schedule?: string | null;
          birth_place?: string | null;
          created_at?: string;
          food_allergies_desc?: string | null;
          food_intolerances_desc?: string | null;
          frequent_disorders?: string[];
          frequent_disorders_desc?: string | null;
          frequent_disorders_other_desc?: string | null;
          hard_fat_loss_body_area?: string | null;
          has_food_allergies?: boolean;
          has_food_intolerances?: boolean | null;
          has_frequent_disorders?: boolean | null;
          has_medical_conditions?: boolean;
          has_physical_limitations?: boolean;
          has_thyroid_issues?: boolean | null;
          height_cm?: number | null;
          hyperactivity_score?: number | null;
          id?: string;
          medical_conditions_desc?: string | null;
          medications_desc?: string | null;
          menstrual_cycle?: Database['public']['Enums']['menstrual_cycle_enum'] | null;
          perfectionism_score?: number | null;
          physical_limitations_desc?: string | null;
          primary_goal?: Database['public']['Enums']['primary_goal_enum'] | null;
          sadness_score?: number | null;
          sport_experience?: string | null;
          takes_medications?: boolean | null;
          thyroid_issues_desc?: string | null;
          updated_at?: string;
          updated_by_client_at?: string | null;
          user_id?: string;
          weight_at_20_kg?: number | null;
          weight_current_kg?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'medical_anamnesis_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: true;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'medical_anamnesis_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: true;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'medical_anamnesis_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: true;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      memberships: {
        Row: {
          created_at: string;
          description: string | null;
          id: string;
          name: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: string;
          name: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: string;
          name?: string;
        };
        Relationships: [];
      };
      modelli_documento: {
        Row: {
          aggiornato_il: string;
          archiviato: boolean;
          attivo: boolean;
          chiave_sistema: string | null;
          codice: string;
          creato_da: string | null;
          creato_il: string;
          descrizione: string | null;
          id: string;
          nome: string;
        };
        Insert: {
          aggiornato_il?: string;
          archiviato?: boolean;
          attivo?: boolean;
          chiave_sistema?: string | null;
          codice: string;
          creato_da?: string | null;
          creato_il?: string;
          descrizione?: string | null;
          id?: string;
          nome: string;
        };
        Update: {
          aggiornato_il?: string;
          archiviato?: boolean;
          attivo?: boolean;
          chiave_sistema?: string | null;
          codice?: string;
          creato_da?: string | null;
          creato_il?: string;
          descrizione?: string | null;
          id?: string;
          nome?: string;
        };
        Relationships: [];
      };
      modelli_documento_versioni: {
        Row: {
          aggiornato_il: string;
          campi: Json;
          campi_firma: Json;
          contenuto_html: string;
          creato_da: string | null;
          creato_il: string;
          giorni_scadenza: number;
          id: string;
          modello_id: string;
          numero: number;
          oggetto_mail: string | null;
          pubblicata_da: string | null;
          pubblicata_il: string | null;
          stato: string;
          testo_mail: string | null;
          valori_comuni: Json | null;
          versione_testo_consenso: string | null;
        };
        Insert: {
          aggiornato_il?: string;
          campi?: Json;
          campi_firma?: Json;
          contenuto_html?: string;
          creato_da?: string | null;
          creato_il?: string;
          giorni_scadenza?: number;
          id?: string;
          modello_id: string;
          numero: number;
          oggetto_mail?: string | null;
          pubblicata_da?: string | null;
          pubblicata_il?: string | null;
          stato?: string;
          testo_mail?: string | null;
          valori_comuni?: Json | null;
          versione_testo_consenso?: string | null;
        };
        Update: {
          aggiornato_il?: string;
          campi?: Json;
          campi_firma?: Json;
          contenuto_html?: string;
          creato_da?: string | null;
          creato_il?: string;
          giorni_scadenza?: number;
          id?: string;
          modello_id?: string;
          numero?: number;
          oggetto_mail?: string | null;
          pubblicata_da?: string | null;
          pubblicata_il?: string | null;
          stato?: string;
          testo_mail?: string | null;
          valori_comuni?: Json | null;
          versione_testo_consenso?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'modelli_documento_versioni_modello_id_fkey';
            columns: ['modello_id'];
            isOneToOne: false;
            referencedRelation: 'modelli_documento';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'modelli_documento_versioni_versione_testo_consenso_fkey';
            columns: ['versione_testo_consenso'];
            isOneToOne: false;
            referencedRelation: 'testi_consenso';
            referencedColumns: ['versione'];
          },
        ];
      };
      notifications: {
        Row: {
          body: string;
          created_at: string;
          data: Json;
          error_message: string | null;
          gym_id: string;
          id: string;
          recipient_ids: string[];
          retry_count: number | null;
          scheduled_at: string | null;
          sent_at: string | null;
          status: Database['public']['Enums']['notification_status'];
          title: string;
        };
        Insert: {
          body: string;
          created_at?: string;
          data?: Json;
          error_message?: string | null;
          gym_id: string;
          id?: string;
          recipient_ids?: string[];
          retry_count?: number | null;
          scheduled_at?: string | null;
          sent_at?: string | null;
          status?: Database['public']['Enums']['notification_status'];
          title: string;
        };
        Update: {
          body?: string;
          created_at?: string;
          data?: Json;
          error_message?: string | null;
          gym_id?: string;
          id?: string;
          recipient_ids?: string[];
          retry_count?: number | null;
          scheduled_at?: string | null;
          sent_at?: string | null;
          status?: Database['public']['Enums']['notification_status'];
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'notifications_gym_id_fkey';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      quick_sheets: {
        Row: {
          allergies: string | null;
          cannot_eat: string | null;
          celiac: string | null;
          created_at: string;
          doctor_indications: string | null;
          id: string;
          intolerances: string | null;
          program_start: string | null;
          protocol_assigned: string | null;
          protocol_notes: string | null;
          relevant_medications: string | null;
          reported_difficulties: string | null;
          updated_at: string;
          user_id: string;
          vegetarian_vegan: string | null;
        };
        Insert: {
          allergies?: string | null;
          cannot_eat?: string | null;
          celiac?: string | null;
          created_at?: string;
          doctor_indications?: string | null;
          id?: string;
          intolerances?: string | null;
          program_start?: string | null;
          protocol_assigned?: string | null;
          protocol_notes?: string | null;
          relevant_medications?: string | null;
          reported_difficulties?: string | null;
          updated_at?: string;
          user_id: string;
          vegetarian_vegan?: string | null;
        };
        Update: {
          allergies?: string | null;
          cannot_eat?: string | null;
          celiac?: string | null;
          created_at?: string;
          doctor_indications?: string | null;
          id?: string;
          intolerances?: string | null;
          program_start?: string | null;
          protocol_assigned?: string | null;
          protocol_notes?: string | null;
          relevant_medications?: string | null;
          reported_difficulties?: string | null;
          updated_at?: string;
          user_id?: string;
          vegetarian_vegan?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'quick_sheets_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: true;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'quick_sheets_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: true;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'quick_sheets_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: true;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      recipe_collections: {
        Row: {
          created_at: string;
          description: string | null;
          id: string;
          is_active: boolean;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          objective?: Database['public']['Enums']['fitness_objective'];
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      recipes: {
        Row: {
          created_at: string;
          description: string | null;
          html_content: string;
          id: string;
          is_active: boolean;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          html_content: string;
          id?: string;
          is_active?: boolean;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          html_content?: string;
          id?: string;
          is_active?: boolean;
          objective?: Database['public']['Enums']['fitness_objective'];
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      registro_accessi: {
        Row: {
          attore: string | null;
          azione: string;
          dettagli: Json | null;
          id: number;
          interessato: string | null;
          palestra_attore: string | null;
          permessi: string[] | null;
          quando: string;
          record_id: string | null;
          ruolo: string | null;
          tabella: string | null;
          tutta_la_rete: boolean | null;
        };
        Insert: {
          attore?: string | null;
          azione: string;
          dettagli?: Json | null;
          id?: never;
          interessato?: string | null;
          palestra_attore?: string | null;
          permessi?: string[] | null;
          quando?: string;
          record_id?: string | null;
          ruolo?: string | null;
          tabella?: string | null;
          tutta_la_rete?: boolean | null;
        };
        Update: {
          attore?: string | null;
          azione?: string;
          dettagli?: Json | null;
          id?: never;
          interessato?: string | null;
          palestra_attore?: string | null;
          permessi?: string[] | null;
          quando?: string;
          record_id?: string | null;
          ruolo?: string | null;
          tabella?: string | null;
          tutta_la_rete?: boolean | null;
        };
        Relationships: [];
      };
      role_user_permissions: {
        Row: {
          description: string | null;
          permissions: Database['public']['Enums']['user_permission'][];
          priority: number;
          role: Database['public']['Enums']['app_role'];
        };
        Insert: {
          description?: string | null;
          permissions: Database['public']['Enums']['user_permission'][];
          priority?: number;
          role: Database['public']['Enums']['app_role'];
        };
        Update: {
          description?: string | null;
          permissions?: Database['public']['Enums']['user_permission'][];
          priority?: number;
          role?: Database['public']['Enums']['app_role'];
        };
        Relationships: [];
      };
      scan_logs: {
        Row: {
          app_version: string | null;
          barcode: string | null;
          checks: Json | null;
          created_at: string;
          duration_ms: number | null;
          error_message: string | null;
          id: string;
          is_allowed: boolean | null;
          objective: Database['public']['Enums']['fitness_objective'] | null;
          ocr_meta: Json | null;
          product: Json | null;
          reasons: string[] | null;
          rules_snapshot: Json | null;
          scan_mode: string;
          status: string;
          user_id: string | null;
        };
        Insert: {
          app_version?: string | null;
          barcode?: string | null;
          checks?: Json | null;
          created_at?: string;
          duration_ms?: number | null;
          error_message?: string | null;
          id?: string;
          is_allowed?: boolean | null;
          objective?: Database['public']['Enums']['fitness_objective'] | null;
          ocr_meta?: Json | null;
          product?: Json | null;
          reasons?: string[] | null;
          rules_snapshot?: Json | null;
          scan_mode?: string;
          status: string;
          user_id?: string | null;
        };
        Update: {
          app_version?: string | null;
          barcode?: string | null;
          checks?: Json | null;
          created_at?: string;
          duration_ms?: number | null;
          error_message?: string | null;
          id?: string;
          is_allowed?: boolean | null;
          objective?: Database['public']['Enums']['fitness_objective'] | null;
          ocr_meta?: Json | null;
          product?: Json | null;
          reasons?: string[] | null;
          rules_snapshot?: Json | null;
          scan_mode?: string;
          status?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      support_users: {
        Row: {
          created_at: string;
          display_name: string | null;
          id: string;
          is_active: boolean;
          must_change_password: boolean;
          password_hash: string;
          role: string;
          updated_at: string;
          username: string;
        };
        Insert: {
          created_at?: string;
          display_name?: string | null;
          id?: string;
          is_active?: boolean;
          must_change_password?: boolean;
          password_hash: string;
          role?: string;
          updated_at?: string;
          username: string;
        };
        Update: {
          created_at?: string;
          display_name?: string | null;
          id?: string;
          is_active?: boolean;
          must_change_password?: boolean;
          password_hash?: string;
          role?: string;
          updated_at?: string;
          username?: string;
        };
        Relationships: [];
      };
      survey_answers: {
        Row: {
          assignment_id: string;
          created_at: string;
          id: string;
          question_id: string;
          response_text: string | null;
          selected_option_id: string | null;
          updated_at: string;
        };
        Insert: {
          assignment_id: string;
          created_at?: string;
          id?: string;
          question_id: string;
          response_text?: string | null;
          selected_option_id?: string | null;
          updated_at?: string;
        };
        Update: {
          assignment_id?: string;
          created_at?: string;
          id?: string;
          question_id?: string;
          response_text?: string | null;
          selected_option_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'survey_answers_assignment_id_fkey';
            columns: ['assignment_id'];
            isOneToOne: false;
            referencedRelation: 'survey_assignments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'survey_answers_assignment_id_fkey';
            columns: ['assignment_id'];
            isOneToOne: false;
            referencedRelation: 'survey_assignments_view';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'survey_answers_assignment_id_fkey';
            columns: ['assignment_id'];
            isOneToOne: false;
            referencedRelation: 'v_my_survey_assignments';
            referencedColumns: ['assignment_id'];
          },
          {
            foreignKeyName: 'survey_answers_question_id_fkey';
            columns: ['question_id'];
            isOneToOne: false;
            referencedRelation: 'survey_questions';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'survey_answers_selected_option_id_fkey';
            columns: ['selected_option_id'];
            isOneToOne: false;
            referencedRelation: 'survey_question_options';
            referencedColumns: ['id'];
          },
        ];
      };
      survey_assignments: {
        Row: {
          assigned_at: string;
          completed_at: string | null;
          created_at: string;
          id: string;
          status: Database['public']['Enums']['survey_assignment_status'];
          survey_id: string;
          updated_at: string;
          user_id: string;
          valid_from: string;
          valid_until: string | null;
        };
        Insert: {
          assigned_at?: string;
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          status?: Database['public']['Enums']['survey_assignment_status'];
          survey_id: string;
          updated_at?: string;
          user_id: string;
          valid_from?: string;
          valid_until?: string | null;
        };
        Update: {
          assigned_at?: string;
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          status?: Database['public']['Enums']['survey_assignment_status'];
          survey_id?: string;
          updated_at?: string;
          user_id?: string;
          valid_from?: string;
          valid_until?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'survey_assignments_survey_id_fkey';
            columns: ['survey_id'];
            isOneToOne: false;
            referencedRelation: 'surveys';
            referencedColumns: ['id'];
          },
        ];
      };
      survey_question_options: {
        Row: {
          id: string;
          option_text: string;
          question_id: string;
          sort_order: number;
        };
        Insert: {
          id?: string;
          option_text: string;
          question_id: string;
          sort_order?: number;
        };
        Update: {
          id?: string;
          option_text?: string;
          question_id?: string;
          sort_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'survey_question_options_question_id_fkey';
            columns: ['question_id'];
            isOneToOne: false;
            referencedRelation: 'survey_questions';
            referencedColumns: ['id'];
          },
        ];
      };
      survey_questions: {
        Row: {
          id: string;
          question_text: string;
          question_type: string;
          sort_order: number;
          survey_id: string;
        };
        Insert: {
          id?: string;
          question_text: string;
          question_type: string;
          sort_order?: number;
          survey_id: string;
        };
        Update: {
          id?: string;
          question_text?: string;
          question_type?: string;
          sort_order?: number;
          survey_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'survey_questions_survey_id_fkey';
            columns: ['survey_id'];
            isOneToOne: false;
            referencedRelation: 'surveys';
            referencedColumns: ['id'];
          },
        ];
      };
      surveys: {
        Row: {
          created_at: string;
          created_by: string;
          description: string | null;
          id: string;
          is_active: boolean;
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          created_by: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          created_by?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      testi_consenso: {
        Row: {
          creato_il: string;
          finalita: string;
          testo: string;
          versione: string;
        };
        Insert: {
          creato_il?: string;
          finalita: string;
          testo: string;
          versione: string;
        };
        Update: {
          creato_il?: string;
          finalita?: string;
          testo?: string;
          versione?: string;
        };
        Relationships: [];
      };
      ticket_attachments: {
        Row: {
          comment_id: string | null;
          content_type: string | null;
          created_at: string;
          file_name: string;
          id: string;
          size_bytes: number | null;
          storage_path: string;
          ticket_id: string;
          uploaded_by: string;
        };
        Insert: {
          comment_id?: string | null;
          content_type?: string | null;
          created_at?: string;
          file_name: string;
          id?: string;
          size_bytes?: number | null;
          storage_path: string;
          ticket_id: string;
          uploaded_by: string;
        };
        Update: {
          comment_id?: string | null;
          content_type?: string | null;
          created_at?: string;
          file_name?: string;
          id?: string;
          size_bytes?: number | null;
          storage_path?: string;
          ticket_id?: string;
          uploaded_by?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'ticket_attachments_comment_id_fkey';
            columns: ['comment_id'];
            isOneToOne: false;
            referencedRelation: 'ticket_comments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'ticket_attachments_ticket_id_fkey';
            columns: ['ticket_id'];
            isOneToOne: false;
            referencedRelation: 'tickets';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'ticket_attachments_uploaded_by_fkey';
            columns: ['uploaded_by'];
            isOneToOne: false;
            referencedRelation: 'support_users';
            referencedColumns: ['id'];
          },
        ];
      };
      ticket_comments: {
        Row: {
          author_id: string;
          body: string;
          created_at: string;
          id: string;
          is_internal: boolean;
          ticket_id: string;
        };
        Insert: {
          author_id: string;
          body: string;
          created_at?: string;
          id?: string;
          is_internal?: boolean;
          ticket_id: string;
        };
        Update: {
          author_id?: string;
          body?: string;
          created_at?: string;
          id?: string;
          is_internal?: boolean;
          ticket_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'ticket_comments_author_id_fkey';
            columns: ['author_id'];
            isOneToOne: false;
            referencedRelation: 'support_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'ticket_comments_ticket_id_fkey';
            columns: ['ticket_id'];
            isOneToOne: false;
            referencedRelation: 'tickets';
            referencedColumns: ['id'];
          },
        ];
      };
      tickets: {
        Row: {
          app_user_id: string | null;
          assigned_to: string | null;
          created_at: string;
          created_by: string;
          description: string;
          id: string;
          priority: string;
          resolved_at: string | null;
          seq: number;
          status: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          app_user_id?: string | null;
          assigned_to?: string | null;
          created_at?: string;
          created_by: string;
          description?: string;
          id?: string;
          priority?: string;
          resolved_at?: string | null;
          seq?: never;
          status?: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          app_user_id?: string | null;
          assigned_to?: string | null;
          created_at?: string;
          created_by?: string;
          description?: string;
          id?: string;
          priority?: string;
          resolved_at?: string | null;
          seq?: never;
          status?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'tickets_assigned_to_fkey';
            columns: ['assigned_to'];
            isOneToOne: false;
            referencedRelation: 'support_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'tickets_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'support_users';
            referencedColumns: ['id'];
          },
        ];
      };
      user_checkup_photos: {
        Row: {
          checkup_id: string;
          created_at: string;
          id: string;
          pose_type: string;
          storage_path: string;
          user_id: string;
        };
        Insert: {
          checkup_id: string;
          created_at?: string;
          id?: string;
          pose_type?: string;
          storage_path: string;
          user_id: string;
        };
        Update: {
          checkup_id?: string;
          created_at?: string;
          id?: string;
          pose_type?: string;
          storage_path?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_checkup_photos_checkup_id_fkey';
            columns: ['checkup_id'];
            isOneToOne: false;
            referencedRelation: 'user_checkups';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_checkup_photos_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_checkup_photos_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_checkup_photos_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      user_checkups: {
        Row: {
          created_at: string;
          created_by: string | null;
          fat_mass_kg: number | null;
          id: string;
          is_filled: boolean | null;
          lean_mass_kg: number | null;
          notes: string | null;
          photos_enabled: boolean;
          updated_at: string;
          user_id: string;
          visceral_fat_level: number | null;
          weight_kg: number | null;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          fat_mass_kg?: number | null;
          id?: string;
          is_filled?: boolean | null;
          lean_mass_kg?: number | null;
          notes?: string | null;
          photos_enabled?: boolean;
          updated_at?: string;
          user_id: string;
          visceral_fat_level?: number | null;
          weight_kg?: number | null;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          fat_mass_kg?: number | null;
          id?: string;
          is_filled?: boolean | null;
          lean_mass_kg?: number | null;
          notes?: string | null;
          photos_enabled?: boolean;
          updated_at?: string;
          user_id?: string;
          visceral_fat_level?: number | null;
          weight_kg?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'user_checkups_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_checkups_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_checkups_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_checkups_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_checkups_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_checkups_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      user_collection_assignments: {
        Row: {
          assigned_at: string;
          assigned_by: string | null;
          collection_id: string;
          created_at: string;
          id: string;
          is_active: boolean;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          assigned_at?: string;
          assigned_by?: string | null;
          collection_id: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          assigned_at?: string;
          assigned_by?: string | null;
          collection_id?: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_collection_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_collection_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_collection_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_collection_assignments_collection_id_fkey';
            columns: ['collection_id'];
            isOneToOne: false;
            referencedRelation: 'recipe_collections';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_collection_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_collection_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_collection_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      user_diet_assignments: {
        Row: {
          assigned_at: string;
          assigned_by: string | null;
          created_at: string;
          description: string | null;
          diet_id: string | null;
          html_content: string;
          id: string;
          is_active: boolean;
          notes: string | null;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          assigned_at?: string;
          assigned_by?: string | null;
          created_at?: string;
          description?: string | null;
          diet_id?: string | null;
          html_content: string;
          id?: string;
          is_active?: boolean;
          notes?: string | null;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          assigned_at?: string;
          assigned_by?: string | null;
          created_at?: string;
          description?: string | null;
          diet_id?: string | null;
          html_content?: string;
          id?: string;
          is_active?: boolean;
          notes?: string | null;
          objective?: Database['public']['Enums']['fitness_objective'];
          title?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_diet_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_diet_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_diet_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_diet_assignments_diet_id_fkey';
            columns: ['diet_id'];
            isOneToOne: false;
            referencedRelation: 'diet_plans';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_diet_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_diet_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_diet_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      user_membership_freezes: {
        Row: {
          created_at: string;
          created_by: string | null;
          end_date: string;
          id: string;
          period: unknown;
          resumed_at: string | null;
          resumed_by: string | null;
          resumed_on: string | null;
          start_date: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          end_date: string;
          id?: string;
          period?: unknown;
          resumed_at?: string | null;
          resumed_by?: string | null;
          resumed_on?: string | null;
          start_date: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          end_date?: string;
          id?: string;
          period?: unknown;
          resumed_at?: string | null;
          resumed_by?: string | null;
          resumed_on?: string | null;
          start_date?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_membership_freezes_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_freezes_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_freezes_created_by_fkey';
            columns: ['created_by'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_membership_freezes_resumed_by_fkey';
            columns: ['resumed_by'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_freezes_resumed_by_fkey';
            columns: ['resumed_by'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_freezes_resumed_by_fkey';
            columns: ['resumed_by'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_membership_freezes_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_freezes_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_freezes_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      user_membership_type_changes: {
        Row: {
          base_end_date: string | null;
          changed_at: string;
          changed_by: string | null;
          end_date: string | null;
          id: string;
          membership_id: string | null;
          membership_name: string;
          previous_membership_id: string | null;
          previous_name: string;
          reason: string | null;
          start_date: string;
          status: Database['public']['Enums']['membership_status'];
          user_id: string;
          user_membership_id: string | null;
        };
        Insert: {
          base_end_date?: string | null;
          changed_at?: string;
          changed_by?: string | null;
          end_date?: string | null;
          id?: string;
          membership_id?: string | null;
          membership_name: string;
          previous_membership_id?: string | null;
          previous_name: string;
          reason?: string | null;
          start_date: string;
          status: Database['public']['Enums']['membership_status'];
          user_id: string;
          user_membership_id?: string | null;
        };
        Update: {
          base_end_date?: string | null;
          changed_at?: string;
          changed_by?: string | null;
          end_date?: string | null;
          id?: string;
          membership_id?: string | null;
          membership_name?: string;
          previous_membership_id?: string | null;
          previous_name?: string;
          reason?: string | null;
          start_date?: string;
          status?: Database['public']['Enums']['membership_status'];
          user_id?: string;
          user_membership_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'user_membership_type_changes_changed_by_fkey';
            columns: ['changed_by'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_type_changes_changed_by_fkey';
            columns: ['changed_by'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_type_changes_changed_by_fkey';
            columns: ['changed_by'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_membership_type_changes_membership_id_fkey';
            columns: ['membership_id'];
            isOneToOne: false;
            referencedRelation: 'memberships';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_type_changes_previous_membership_id_fkey';
            columns: ['previous_membership_id'];
            isOneToOne: false;
            referencedRelation: 'memberships';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_type_changes_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_type_changes_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_membership_type_changes_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_membership_type_changes_user_membership_id_fkey';
            columns: ['user_membership_id'];
            isOneToOne: false;
            referencedRelation: 'user_memberships';
            referencedColumns: ['id'];
          },
        ];
      };
      user_memberships: {
        Row: {
          base_end_date: string | null;
          created_at: string;
          end_date: string | null;
          gym_id: string;
          id: string;
          membership_id: string;
          start_date: string;
          status: Database['public']['Enums']['membership_status'];
          user_id: string;
        };
        Insert: {
          base_end_date?: string | null;
          created_at?: string;
          end_date?: string | null;
          gym_id: string;
          id?: string;
          membership_id: string;
          start_date?: string;
          status?: Database['public']['Enums']['membership_status'];
          user_id: string;
        };
        Update: {
          base_end_date?: string | null;
          created_at?: string;
          end_date?: string | null;
          gym_id?: string;
          id?: string;
          membership_id?: string;
          start_date?: string;
          status?: Database['public']['Enums']['membership_status'];
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_memberships_gym_id_fkey';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_memberships_membership_id_fkey';
            columns: ['membership_id'];
            isOneToOne: false;
            referencedRelation: 'memberships';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_memberships_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_memberships_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_memberships_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      user_notifications: {
        Row: {
          created_at: string;
          notification_id: string;
          read_at: string | null;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          notification_id: string;
          read_at?: string | null;
          user_id: string;
        };
        Update: {
          created_at?: string;
          notification_id?: string;
          read_at?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_notifications_notification_id_fkey';
            columns: ['notification_id'];
            isOneToOne: false;
            referencedRelation: 'app_user_notifications_view';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_notifications_notification_id_fkey';
            columns: ['notification_id'];
            isOneToOne: false;
            referencedRelation: 'notifications';
            referencedColumns: ['id'];
          },
        ];
      };
      user_permissions: {
        Row: {
          created_at: string;
          permission: Database['public']['Enums']['user_permission'];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          permission: Database['public']['Enums']['user_permission'];
          user_id: string;
        };
        Update: {
          created_at?: string;
          permission?: Database['public']['Enums']['user_permission'];
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_permissions_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_permissions_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_permissions_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      user_recipe_assignments: {
        Row: {
          assigned_at: string;
          assigned_by: string | null;
          created_at: string;
          description: string | null;
          html_content: string;
          id: string;
          is_active: boolean;
          notes: string | null;
          objective: Database['public']['Enums']['fitness_objective'];
          recipe_id: string | null;
          title: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          assigned_at?: string;
          assigned_by?: string | null;
          created_at?: string;
          description?: string | null;
          html_content: string;
          id?: string;
          is_active?: boolean;
          notes?: string | null;
          objective: Database['public']['Enums']['fitness_objective'];
          recipe_id?: string | null;
          title: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          assigned_at?: string;
          assigned_by?: string | null;
          created_at?: string;
          description?: string | null;
          html_content?: string;
          id?: string;
          is_active?: boolean;
          notes?: string | null;
          objective?: Database['public']['Enums']['fitness_objective'];
          recipe_id?: string | null;
          title?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_recipe_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_recipe_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_recipe_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_recipe_assignments_recipe_id_fkey';
            columns: ['recipe_id'];
            isOneToOne: false;
            referencedRelation: 'recipes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_recipe_assignments_recipe_id_fkey';
            columns: ['recipe_id'];
            isOneToOne: false;
            referencedRelation: 'v_my_recipes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_recipe_assignments_recipe_id_fkey';
            columns: ['recipe_id'];
            isOneToOne: false;
            referencedRelation: 'v_my_recipes_all_phases';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_recipe_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_recipe_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_recipe_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
        ];
      };
      user_video_progress: {
        Row: {
          completed_at: string | null;
          created_at: string;
          id: string;
          playback_position: number;
          updated_at: string;
          user_id: string;
          video_id: string;
        };
        Insert: {
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          playback_position?: number;
          updated_at?: string;
          user_id: string;
          video_id: string;
        };
        Update: {
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          playback_position?: number;
          updated_at?: string;
          user_id?: string;
          video_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_video_progress_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_video_progress_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_video_progress_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_video_progress_video_id_fkey';
            columns: ['video_id'];
            isOneToOne: false;
            referencedRelation: 'videos';
            referencedColumns: ['id'];
          },
        ];
      };
      user_workout_assignments: {
        Row: {
          assigned_at: string;
          assigned_by: string | null;
          created_at: string;
          description: string | null;
          external_url: string | null;
          html_content: string;
          id: string;
          is_active: boolean;
          notes: string | null;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at: string;
          user_id: string;
          workout_id: string | null;
        };
        Insert: {
          assigned_at?: string;
          assigned_by?: string | null;
          created_at?: string;
          description?: string | null;
          external_url?: string | null;
          html_content: string;
          id?: string;
          is_active?: boolean;
          notes?: string | null;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at?: string;
          user_id: string;
          workout_id?: string | null;
        };
        Update: {
          assigned_at?: string;
          assigned_by?: string | null;
          created_at?: string;
          description?: string | null;
          external_url?: string | null;
          html_content?: string;
          id?: string;
          is_active?: boolean;
          notes?: string | null;
          objective?: Database['public']['Enums']['fitness_objective'];
          title?: string;
          updated_at?: string;
          user_id?: string;
          workout_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'user_workout_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_workout_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_workout_assignments_assigned_by_fkey';
            columns: ['assigned_by'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_workout_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_workout_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_workout_assignments_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'user_workout_assignments_workout_id_fkey';
            columns: ['workout_id'];
            isOneToOne: false;
            referencedRelation: 'workout_plans';
            referencedColumns: ['id'];
          },
        ];
      };
      video_allowed_memberships: {
        Row: {
          created_at: string | null;
          membership_id: string;
          video_id: string;
        };
        Insert: {
          created_at?: string | null;
          membership_id: string;
          video_id: string;
        };
        Update: {
          created_at?: string | null;
          membership_id?: string;
          video_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'video_allowed_memberships_membership_id_fkey';
            columns: ['membership_id'];
            isOneToOne: false;
            referencedRelation: 'memberships';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'video_allowed_memberships_video_id_fkey';
            columns: ['video_id'];
            isOneToOne: false;
            referencedRelation: 'videos';
            referencedColumns: ['id'];
          },
        ];
      };
      video_categories: {
        Row: {
          created_at: string;
          description: string | null;
          gym_id: string | null;
          id: string;
          name: string;
          parent_id: string | null;
          slug: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          gym_id?: string | null;
          id?: string;
          name: string;
          parent_id?: string | null;
          slug: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          gym_id?: string | null;
          id?: string;
          name?: string;
          parent_id?: string | null;
          slug?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'video_categories_parent_id_fkey';
            columns: ['parent_id'];
            isOneToOne: false;
            referencedRelation: 'video_categories';
            referencedColumns: ['id'];
          },
        ];
      };
      videos: {
        Row: {
          category_id: string | null;
          created_at: string;
          description: string | null;
          duration_seconds: number | null;
          free: boolean;
          id: string;
          is_active: boolean;
          position: number;
          published_at: string | null;
          source_video_url: string | null;
          thumbnail_url: string | null;
          title: string;
          updated_at: string;
          vimeo_id: string;
        };
        Insert: {
          category_id?: string | null;
          created_at?: string;
          description?: string | null;
          duration_seconds?: number | null;
          free?: boolean;
          id?: string;
          is_active?: boolean;
          position?: number;
          published_at?: string | null;
          source_video_url?: string | null;
          thumbnail_url?: string | null;
          title: string;
          updated_at?: string;
          vimeo_id: string;
        };
        Update: {
          category_id?: string | null;
          created_at?: string;
          description?: string | null;
          duration_seconds?: number | null;
          free?: boolean;
          id?: string;
          is_active?: boolean;
          position?: number;
          published_at?: string | null;
          source_video_url?: string | null;
          thumbnail_url?: string | null;
          title?: string;
          updated_at?: string;
          vimeo_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'videos_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'video_categories';
            referencedColumns: ['id'];
          },
        ];
      };
      workout_plans: {
        Row: {
          created_at: string;
          description: string | null;
          external_url: string | null;
          html_content: string;
          id: string;
          is_active: boolean;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          external_url?: string | null;
          html_content: string;
          id?: string;
          is_active?: boolean;
          objective: Database['public']['Enums']['fitness_objective'];
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          external_url?: string | null;
          html_content?: string;
          id?: string;
          is_active?: boolean;
          objective?: Database['public']['Enums']['fitness_objective'];
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      youtube_live_events: {
        Row: {
          cover_url: string | null;
          created_at: string;
          description: string | null;
          ends_at: string | null;
          gym_id: string | null;
          id: string;
          starts_at: string;
          status: Database['public']['Enums']['youtube_live_status'];
          title: string;
          updated_at: string;
          youtube_url: string;
        };
        Insert: {
          cover_url?: string | null;
          created_at?: string;
          description?: string | null;
          ends_at?: string | null;
          gym_id?: string | null;
          id?: string;
          starts_at: string;
          status?: Database['public']['Enums']['youtube_live_status'];
          title: string;
          updated_at?: string;
          youtube_url: string;
        };
        Update: {
          cover_url?: string | null;
          created_at?: string;
          description?: string | null;
          ends_at?: string | null;
          gym_id?: string | null;
          id?: string;
          starts_at?: string;
          status?: Database['public']['Enums']['youtube_live_status'];
          title?: string;
          updated_at?: string;
          youtube_url?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      app_config_assistente: {
        Row: {
          faq_benvenuto: string | null;
          id: number | null;
        };
        Insert: {
          faq_benvenuto?: string | null;
          id?: number | null;
        };
        Update: {
          faq_benvenuto?: string | null;
          id?: number | null;
        };
        Relationships: [];
      };
      app_config_documenti: {
        Row: {
          id: number | null;
          support_email: string | null;
          terms_html: string | null;
          versione_informativa: number | null;
          versione_termini: number | null;
        };
        Insert: {
          id?: number | null;
          support_email?: string | null;
          terms_html?: string | null;
          versione_informativa?: never;
          versione_termini?: never;
        };
        Update: {
          id?: number | null;
          support_email?: string | null;
          terms_html?: string | null;
          versione_informativa?: never;
          versione_termini?: never;
        };
        Relationships: [];
      };
      app_config_privacy_policy: {
        Row: {
          id: number | null;
          privacy_policy_html: string | null;
        };
        Insert: {
          id?: number | null;
          privacy_policy_html?: string | null;
        };
        Update: {
          id?: number | null;
          privacy_policy_html?: string | null;
        };
        Relationships: [];
      };
      app_config_public: {
        Row: {
          banner_key: string | null;
          banner_key_male: string | null;
          id: number | null;
          latest_version: string | null;
          maintenance_message: string | null;
          maintenance_mode: boolean | null;
          min_supported_version: string | null;
          store_url_android: string | null;
          store_url_ios: string | null;
          theme_female: Json | null;
          theme_male: Json | null;
        };
        Insert: {
          banner_key?: string | null;
          banner_key_male?: string | null;
          id?: number | null;
          latest_version?: string | null;
          maintenance_message?: string | null;
          maintenance_mode?: boolean | null;
          min_supported_version?: string | null;
          store_url_android?: string | null;
          store_url_ios?: string | null;
          theme_female?: never;
          theme_male?: never;
        };
        Update: {
          banner_key?: string | null;
          banner_key_male?: string | null;
          id?: number | null;
          latest_version?: string | null;
          maintenance_message?: string | null;
          maintenance_mode?: boolean | null;
          min_supported_version?: string | null;
          store_url_android?: string | null;
          store_url_ios?: string | null;
          theme_female?: never;
          theme_male?: never;
        };
        Relationships: [];
      };
      app_user_notifications_view: {
        Row: {
          data: Json | null;
          description: string | null;
          id: string | null;
          is_read: boolean | null;
          read_at: string | null;
          sent_at: string | null;
          title: string | null;
          user_id: string | null;
        };
        Relationships: [];
      };
      survey_assignments_view: {
        Row: {
          created_at: string | null;
          first_name: string | null;
          gym_id: string | null;
          id: string | null;
          last_name: string | null;
          primary_email: string | null;
          status: Database['public']['Enums']['survey_assignment_status'] | null;
          survey_id: string | null;
          survey_title: string | null;
          updated_at: string | null;
          user_id: string | null;
          valid_from: string | null;
          valid_until: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'survey_assignments_survey_id_fkey';
            columns: ['survey_id'];
            isOneToOne: false;
            referencedRelation: 'surveys';
            referencedColumns: ['id'];
          },
        ];
      };
      v_app_users_list: {
        Row: {
          address_line1: string | null;
          address_line2: string | null;
          app_role: Database['public']['Enums']['app_role'] | null;
          birth_date: string | null;
          city: string | null;
          coach_full_name: string | null;
          coach_id: string | null;
          commercial_full_name: string | null;
          commercial_id: string | null;
          created_at: string | null;
          cura_started_at: string | null;
          first_name: string | null;
          flow_deadline_at: string | null;
          flow_status: Database['public']['Enums']['flow_status_enum'] | null;
          gender: Database['public']['Enums']['gender_enum'] | null;
          gym_id: string | null;
          id: string | null;
          is_active: boolean | null;
          last_checkup_at: string | null;
          last_name: string | null;
          membership_started_at: string | null;
          membership_type_ids: string[] | null;
          memberships: Json | null;
          phone_number: string | null;
          postal_code: string | null;
          primary_email: string | null;
          program_status: Database['public']['Enums']['user_program_status'] | null;
          region: string | null;
          training_started_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          address_line1?: string | null;
          address_line2?: string | null;
          app_role?: Database['public']['Enums']['app_role'] | null;
          birth_date?: string | null;
          city?: string | null;
          coach_full_name?: never;
          coach_id?: string | null;
          commercial_full_name?: never;
          commercial_id?: string | null;
          created_at?: string | null;
          cura_started_at?: string | null;
          first_name?: string | null;
          flow_deadline_at?: string | null;
          flow_status?: Database['public']['Enums']['flow_status_enum'] | null;
          gender?: Database['public']['Enums']['gender_enum'] | null;
          gym_id?: string | null;
          id?: string | null;
          is_active?: boolean | null;
          last_checkup_at?: string | null;
          last_name?: string | null;
          membership_started_at?: never;
          membership_type_ids?: never;
          memberships?: never;
          phone_number?: string | null;
          postal_code?: string | null;
          primary_email?: string | null;
          program_status?: Database['public']['Enums']['user_program_status'] | null;
          region?: string | null;
          training_started_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          address_line1?: string | null;
          address_line2?: string | null;
          app_role?: Database['public']['Enums']['app_role'] | null;
          birth_date?: string | null;
          city?: string | null;
          coach_full_name?: never;
          coach_id?: string | null;
          commercial_full_name?: never;
          commercial_id?: string | null;
          created_at?: string | null;
          cura_started_at?: string | null;
          first_name?: string | null;
          flow_deadline_at?: string | null;
          flow_status?: Database['public']['Enums']['flow_status_enum'] | null;
          gender?: Database['public']['Enums']['gender_enum'] | null;
          gym_id?: string | null;
          id?: string | null;
          is_active?: boolean | null;
          last_checkup_at?: string | null;
          last_name?: string | null;
          membership_started_at?: never;
          membership_type_ids?: never;
          memberships?: never;
          phone_number?: string | null;
          postal_code?: string | null;
          primary_email?: string | null;
          program_status?: Database['public']['Enums']['user_program_status'] | null;
          region?: string | null;
          training_started_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_coach_id_fkey';
            columns: ['coach_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'app_users_coach_id_fkey';
            columns: ['coach_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'app_users_coach_id_fkey';
            columns: ['coach_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'app_users_commercial_id_fkey';
            columns: ['commercial_id'];
            isOneToOne: false;
            referencedRelation: 'app_users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'app_users_commercial_id_fkey';
            columns: ['commercial_id'];
            isOneToOne: false;
            referencedRelation: 'v_app_users_list';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'app_users_commercial_id_fkey';
            columns: ['commercial_id'];
            isOneToOne: false;
            referencedRelation: 'v_user_anamnesis';
            referencedColumns: ['user_id'];
          },
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      v_my_attachments: {
        Row: {
          assignment_id: string | null;
          content_type: string | null;
          created_at: string | null;
          display_name: string | null;
          id: string | null;
          object_path: string | null;
          sort_order: number | null;
        };
        Relationships: [];
      };
      v_my_diets: {
        Row: {
          created_at: string | null;
          description: string | null;
          gym_id: string | null;
          html_content: string | null;
          id: string | null;
          is_active: boolean | null;
          objective: Database['public']['Enums']['fitness_objective'] | null;
          title: string | null;
          updated_at: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      v_my_diets_all_phases: {
        Row: {
          created_at: string | null;
          description: string | null;
          gym_id: string | null;
          html_content: string | null;
          id: string | null;
          is_active: boolean | null;
          is_current: boolean | null;
          objective: Database['public']['Enums']['fitness_objective'] | null;
          title: string | null;
          updated_at: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      v_my_recipes: {
        Row: {
          created_at: string | null;
          description: string | null;
          gym_id: string | null;
          html_content: string | null;
          id: string | null;
          is_active: boolean | null;
          objective: Database['public']['Enums']['fitness_objective'] | null;
          title: string | null;
          updated_at: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      v_my_recipes_all_phases: {
        Row: {
          created_at: string | null;
          description: string | null;
          gym_id: string | null;
          html_content: string | null;
          id: string | null;
          is_active: boolean | null;
          is_current: boolean | null;
          objective: Database['public']['Enums']['fitness_objective'] | null;
          title: string | null;
          updated_at: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      v_my_survey_assignments: {
        Row: {
          assigned_at: string | null;
          assignment_id: string | null;
          assignment_status: Database['public']['Enums']['survey_assignment_status'] | null;
          question_count: number | null;
          survey_id: string | null;
          survey_title: string | null;
          user_id: string | null;
          valid_from: string | null;
          valid_until: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'survey_assignments_survey_id_fkey';
            columns: ['survey_id'];
            isOneToOne: false;
            referencedRelation: 'surveys';
            referencedColumns: ['id'];
          },
        ];
      };
      v_my_workouts: {
        Row: {
          created_at: string | null;
          description: string | null;
          external_url: string | null;
          gym_id: string | null;
          html_content: string | null;
          id: string | null;
          is_active: boolean | null;
          objective: Database['public']['Enums']['fitness_objective'] | null;
          title: string | null;
          updated_at: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      v_my_workouts_all_phases: {
        Row: {
          created_at: string | null;
          description: string | null;
          external_url: string | null;
          gym_id: string | null;
          html_content: string | null;
          id: string | null;
          is_active: boolean | null;
          is_current: boolean | null;
          objective: Database['public']['Enums']['fitness_objective'] | null;
          title: string | null;
          updated_at: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
      v_registro_accessi: {
        Row: {
          attore: string | null;
          attore_email: string | null;
          attore_nome: string | null;
          azione: string | null;
          dettagli: Json | null;
          id: number | null;
          interessato: string | null;
          interessato_email: string | null;
          interessato_nome: string | null;
          palestra_attore: string | null;
          palestra_attore_nome: string | null;
          permessi: string[] | null;
          quando: string | null;
          record_id: string | null;
          ruolo: string | null;
          tabella: string | null;
          tutta_la_rete: boolean | null;
        };
        Relationships: [];
      };
      v_user_anamnesis: {
        Row: {
          anamnesis_id: string | null;
          anger_score: number | null;
          anxiety_score: number | null;
          availability_schedule: string | null;
          birth_date: string | null;
          birth_place: string | null;
          created_at: string | null;
          first_name: string | null;
          food_allergies_desc: string | null;
          food_intolerances_desc: string | null;
          frequent_disorders: string[] | null;
          frequent_disorders_desc: string | null;
          frequent_disorders_other_desc: string | null;
          gym_id: string | null;
          hard_fat_loss_body_area: string | null;
          has_food_allergies: boolean | null;
          has_food_intolerances: boolean | null;
          has_frequent_disorders: boolean | null;
          has_medical_conditions: boolean | null;
          has_physical_limitations: boolean | null;
          has_thyroid_issues: boolean | null;
          height_cm: number | null;
          hyperactivity_score: number | null;
          last_name: string | null;
          medical_conditions_desc: string | null;
          medications_desc: string | null;
          menstrual_cycle: Database['public']['Enums']['menstrual_cycle_enum'] | null;
          perfectionism_score: number | null;
          phone_number: string | null;
          physical_limitations_desc: string | null;
          primary_goal: Database['public']['Enums']['primary_goal_enum'] | null;
          sadness_score: number | null;
          sport_experience: string | null;
          takes_medications: boolean | null;
          thyroid_issues_desc: string | null;
          updated_at: string | null;
          updated_by_client_at: string | null;
          user_id: string | null;
          weight_at_20_kg: number | null;
          weight_current_kg: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'app_users_gym_fk';
            columns: ['gym_id'];
            isOneToOne: false;
            referencedRelation: 'gyms';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Functions: {
      _clienti_da_eliminare: {
        Args: { p_mesi?: number };
        Returns: {
          motivo: string;
          user_id: string;
        }[];
      };
      _compat_uri: { Args: { input: string }; Returns: string };
      _documenti_file_nel_bucket: { Args: { p_path: string }; Returns: boolean };
      _documento_testo_superato: {
        Args: { p_documento_id: string };
        Returns: boolean;
      };
      _finalita_registrata_dal_modello: {
        Args: { p_modello_id: string };
        Returns: string;
      };
      _get_default_gym_id: { Args: never; Returns: string };
      _is_valid_cta_gradients: { Args: { g: Json }; Returns: boolean };
      _job_cleanup_orphan_storage: { Args: never; Returns: undefined };
      _job_process_scheduled_notifications: { Args: never; Returns: undefined };
      _job_pulizia_conservazione: { Args: never; Returns: undefined };
      _job_pulizia_temporanei_documenti: { Args: never; Returns: undefined };
      _job_sync_user_flow_out_of_flow: { Args: never; Returns: undefined };
      _permesso_da_abbonamento: {
        Args: never;
        Returns: Database['public']['Enums']['user_permission'];
      };
      _stato_consensi_di: {
        Args: { p_user_id: string };
        Returns: {
          azione: string;
          data: string;
          finalita: string;
          testo_corrente: string;
          valido: boolean;
          versione_corrente: string;
          versione_data: string;
        }[];
      };
      _storage_can_access_checkup_files: {
        Args: { mode: string; object_name: string };
        Returns: boolean;
      };
      _testo_con_valori_comuni: {
        Args: { p_html: string; p_valori: Json };
        Returns: string;
      };
      _togli_destinatario_dalle_notifiche: {
        Args: { p_user_id: string };
        Returns: Record<string, unknown>;
      };
      abbonamenti_congelati: { Args: never; Returns: boolean };
      abbonamenti_in_app: {
        Args: never;
        Returns: {
          descrizione: string;
          etichetta: string;
          fine: string;
          id: string;
          inizio: string;
          nome: string;
        }[];
      };
      accesso_app: {
        Args: never;
        Returns: {
          accesso: boolean;
          apre_il: string;
          aree: string[];
          fine: string;
          inizio: string;
          messaggio: string;
          motivo: string;
          titolo: string;
        }[];
      };
      assign_survey_to_gym_clients: {
        Args: {
          p_abbonati?: boolean;
          p_gym_id: string;
          p_survey_id: string;
          p_valid_from?: string;
          p_valid_until?: string;
        };
        Returns: number;
      };
      assign_survey_to_users: {
        Args: { p_survey_id: string; p_user_ids: string[] };
        Returns: number;
      };
      bootstrap_current_user: { Args: never; Returns: undefined };
      change_user_membership_type: {
        Args: {
          p_expected_membership_id: string;
          p_membership_id: string;
          p_reason?: string;
          p_request_id: string;
          p_user_membership_id: string;
        };
        Returns: string;
      };
      consenso_valido: { Args: { p_finalita: string }; Returns: boolean };
      count_content_image_usage: {
        Args: { objectpath: string };
        Returns: number;
      };
      create_membership_freeze: {
        Args: {
          p_end_date: string;
          p_request_id: string;
          p_start_date: string;
          p_user_id: string;
        };
        Returns: Json;
      };
      documenti_consensi_versione_precedente: {
        Args: { p_limite?: number; p_modello_id: string; p_offset?: number };
        Returns: {
          cognome: string;
          nome: string;
          palestra: string;
          totale: number;
          user_id: string;
          versione_corrente: string;
          versione_data: string;
        }[];
      };
      documenti_destinatari: {
        Args: { p_azione?: string; p_cerca?: string; p_limite?: number };
        Returns: {
          cognome: string;
          nome: string;
          palestra: string;
          user_id: string;
        }[];
      };
      documenti_destinatario: {
        Args: { p_azione: string; p_user_id: string };
        Returns: Json;
      };
      documenti_elenco: {
        Args: {
          p_al?: string;
          p_cerca?: string;
          p_dal?: string;
          p_limite?: number;
          p_modello_id?: string;
          p_offset?: number;
          p_ordine?: string;
          p_stati?: string[];
          p_user_id?: string;
        };
        Returns: {
          annullato_il: string;
          canale: string;
          cognome: string;
          creato_il: string;
          firmato_il: string;
          firmato_su_carta_il: string;
          id: string;
          inviato_il: string;
          mail_da_verificare: boolean;
          modello_id: string;
          modello_nome: string;
          nome: string;
          palestra: string;
          registrato_da_nome: string;
          rifiutato_il: string;
          rinvii: number;
          scade_il: string;
          scaduto_il: string;
          stato: string;
          totale: number;
          user_id: string;
          versione: number;
        }[];
      };
      documenti_posso: {
        Args: { p_azione: string; p_user_id?: string };
        Returns: boolean;
      };
      documenti_temporanei_scaduti: {
        Args: { p_limite?: number; p_minuti?: number };
        Returns: string[];
      };
      documento_annullato_dallo_staff: {
        Args: {
          p_attore: string;
          p_documento_id: string;
          p_motivo: string;
          p_stati_attesi?: string[];
        };
        Returns: Json;
      };
      documento_avanza: {
        Args: {
          p_documento_id: string;
          p_motivo?: string;
          p_quando?: string;
          p_stato: string;
        };
        Returns: string;
      };
      documento_completa_firma: {
        Args: {
          p_audit_conferma_originale: boolean;
          p_audit_path: string;
          p_audit_sha256: string;
          p_documento_id: string;
          p_firmato_il: string;
          p_firmato_path: string;
          p_firmato_sha256: string;
        };
        Returns: Json;
      };
      documento_persone: {
        Args: { p_documento_id: string };
        Returns: {
          annullato_da_nome: string;
          creato_da_nome: string;
          registrato_da_nome: string;
        }[];
      };
      documento_rinvio_concluso: {
        Args: { p_attore?: string; p_documento_id: string; p_riuscito: boolean };
        Returns: Json;
      };
      documento_rinvio_inizia: {
        Args: { p_documento_id: string };
        Returns: Json;
      };
      documento_scaricamenti: {
        Args: { p_documento_id: string };
        Returns: {
          attore: string;
          attore_nome: string;
          file: string;
          quando: string;
        }[];
      };
      documento_segna_inviato: {
        Args: {
          p_attore: string;
          p_documento_id: string;
          p_originale_path: string;
          p_originale_sha256: string;
          p_scade_il: string;
          p_submission_id: number;
          p_submitter_id: number;
          p_template_id: number;
        };
        Returns: boolean;
      };
      expire_overdue_surveys: { Args: never; Returns: undefined };
      get_customer_location_options: {
        Args: { p_gym_id: string };
        Returns: {
          kind: string;
          value: string;
        }[];
      };
      get_gym_active_videos_by_category: {
        Args: { p_gym_id: string };
        Returns: Json;
      };
      get_orphaned_avatars: { Args: { p_limit?: number }; Returns: string[] };
      get_orphaned_checkup_photos: {
        Args: { p_limit?: number };
        Returns: string[];
      };
      get_staff_options: {
        Args: { p_gym_id: string };
        Returns: {
          first_name: string;
          id: string;
          is_coach: boolean;
          is_commercial: boolean;
          last_name: string;
        }[];
      };
      get_survey_stats: { Args: { p_survey_id: string }; Returns: Json };
      get_user_fitness_overview: {
        Args: {
          _include_inactive?: boolean;
          _objective: Database['public']['Enums']['fitness_objective'];
          _user_id: string;
        };
        Returns: Json;
      };
      get_user_survey_details: {
        Args: { p_survey_id: string; p_user_id: string };
        Returns: Json;
      };
      impatto_nuova_versione_modello: {
        Args: { p_modello_id: string };
        Returns: number;
      };
      imposta_nascondi_app: {
        Args: { p_cosa: string; p_user_id: string; p_valore: boolean };
        Returns: undefined;
      };
      list_objects_gym: {
        Args: {
          bucketid: string;
          limits?: number;
          offsets?: number;
          prefix?: string;
          q?: string;
        };
        Returns: {
          created_at: string;
          id: string;
          last_accessed_at: string;
          metadata: Json;
          name: string;
          updated_at: string;
        }[];
      };
      me: { Args: never; Returns: Json };
      me_detailed: { Args: never; Returns: Json };
      membership_freeze_state: { Args: { p_user_id: string }; Returns: Json };
      membership_type_change_history: {
        Args: {
          p_before_at?: string;
          p_before_id?: string;
          p_limit?: number;
          p_user_id: string;
        };
        Returns: Json;
      };
      mia_anamnesi: { Args: never; Returns: Json };
      miei_documenti: {
        Args: never;
        Returns: {
          canale: string;
          email_destinatario: string;
          file_disponibile: boolean;
          firmato_il: string;
          id: string;
          inviato_il: string;
          scade_il: string;
          stato: string;
          titolo: string;
        }[];
      };
      modello_bozza_salva: {
        Args: {
          p_atteso_aggiornato_il?: string;
          p_attore: string;
          p_bozza: Json;
          p_modello_id: string;
          p_versione_id: string;
        };
        Returns: Json;
      };
      preview_membership_freeze: {
        Args: { p_end_date: string; p_start_date: string; p_user_id: string };
        Returns: Json;
      };
      pubblica_versione_modello:
        | { Args: { p_versione_id: string }; Returns: Json }
        | {
            Args: { p_atteso_aggiornato_il: string; p_versione_id: string };
            Returns: Json;
          };
      rbac_roles: {
        Args: never;
        Returns: {
          description: string;
          priority: number;
          role: Database['public']['Enums']['app_role'];
        }[];
      };
      registra_consenso_da_documento: {
        Args: { p_documento_id: string };
        Returns: number;
      };
      registra_documento_cartaceo: {
        Args: {
          p_dati: Json;
          p_documento_id: string;
          p_file_ricevuti: Json;
          p_firmato_su_carta_il: string;
          p_html_reso: string;
          p_modello_versione_id: string;
          p_origine: string;
          p_pagine: number;
          p_registrato_da: string;
          p_scansione_path: string;
          p_scansione_sha256: string;
          p_user_id: string;
        };
        Returns: Json;
      };
      registra_esportazione: {
        Args: {
          p_dettagli?: Json;
          p_formato: string;
          p_interessato?: string;
          p_record_id?: string;
          p_tabella: string;
        };
        Returns: undefined;
      };
      registra_lettura: {
        Args: { p_interessato: string; p_tabella: string };
        Returns: undefined;
      };
      registra_scambio_assistente: {
        Args: {
          p_chiave: string;
          p_domanda: string;
          p_foto?: number;
          p_latenza_ms?: number;
          p_modello?: string;
          p_riferimento?: string;
          p_rinvio_gruppo?: boolean;
          p_risposta: string;
        };
        Returns: undefined;
      };
      reorder_videos_in_category: {
        Args: { p_category_id: string; p_video_ids: string[] };
        Returns: undefined;
      };
      resume_membership_freeze: { Args: { p_freeze_id: string }; Returns: Json };
      revoca_consenso_documentale: {
        Args: { p_finalita: string; p_user_id: string };
        Returns: number;
      };
      salva_mia_anamnesi: { Args: { p_dati: Json }; Returns: Json };
      segnala_risposta_assistente: {
        Args: { p_riferimento: string };
        Returns: boolean;
      };
      set_avatar_key: {
        Args: { p_key: string; p_user_id: string };
        Returns: undefined;
      };
      set_user_role: {
        Args: {
          p_new_role: Database['public']['Enums']['app_role'];
          p_user_id: string;
        };
        Returns: undefined;
      };
      staff_display_name: { Args: { p_id: string }; Returns: string };
      stato_accesso: {
        Args: never;
        Returns: {
          accesso: boolean;
          apre_il: string;
          fine: string;
          inizio: string;
          messaggio: string;
          motivo: string;
          titolo: string;
        }[];
      };
      stato_consensi: {
        Args: never;
        Returns: {
          azione: string;
          data: string;
          finalita: string;
          testo_corrente: string;
          valido: boolean;
          versione_corrente: string;
          versione_data: string;
        }[];
      };
      stato_consensi_utente: {
        Args: { p_user_id: string };
        Returns: {
          azione: string;
          data: string;
          documento_id: string;
          finalita: string;
          origine: string;
          registrato_da: string;
          registrato_da_nome: string;
          testo_corrente: string;
          valido: boolean;
          versione_corrente: string;
          versione_data: string;
        }[];
      };
      stats_daily_activity: {
        Args: { p_days?: number; p_gym_id?: string };
        Returns: Json;
      };
      stats_dashboard: {
        Args: { p_gym_id?: string; p_months?: number };
        Returns: Json;
      };
      stats_dashboard_extra: {
        Args: { p_gym_id?: string; p_months?: number };
        Returns: Json;
      };
      submit_survey_assignment: {
        Args: { p_assignment_id: string };
        Returns: boolean;
      };
      sync_all_memberships_and_roles: { Args: never; Returns: undefined };
      sync_auth_ban_from_app_users: { Args: never; Returns: undefined };
      sync_membership_freeze_flags: { Args: never; Returns: undefined };
      sync_stato_abbonamento: {
        Args: { p_user_id: string };
        Returns: undefined;
      };
      sync_stato_abbonamento_tutti: { Args: never; Returns: undefined };
      sync_user_membership_statuses: { Args: never; Returns: undefined };
      update_youtube_live_statuses: { Args: never; Returns: undefined };
      user_has_active_membership: {
        Args: { p_user_id: string };
        Returns: boolean;
      };
      valida_versione_modello: {
        Args: { p_versione_id: string };
        Returns: string[];
      };
      video_category_page: { Args: { p_category_id: string }; Returns: Json };
      video_category_total_video_count: {
        Args: { p_category_id: string };
        Returns: number;
      };
    };
    Enums: {
      app_role: 'admin' | 'operator' | 'client';
      chat_sender_type: 'user' | 'operator' | 'bot';
      conversation_status: 'active' | 'waiting_operator' | 'archived';
      fitness_objective:
        | 'dimagrimento'
        | 'costruzione_muscolare'
        | 'mantenimento'
        | '8_settimane_shock';
      flow_status_enum: 'in_flow' | 'out_of_flow' | 'no_checkup';
      gender_enum: 'maschio' | 'femmina' | 'non_binario' | 'altro' | 'non_dichiarato';
      membership_status: 'pending' | 'active' | 'expired' | 'suspended';
      menstrual_cycle_enum:
        | 'regolare'
        | 'irregolare'
        | 'non_applicabile'
        | 'non_dichiarato'
        | 'menopausa'
        | 'in_menopausa'
        | 'preferisco_non_specificare';
      notification_status: 'draft' | 'scheduled' | 'sent' | 'cancelled';
      primary_goal_enum:
        | 'perdita_di_grasso'
        | 'tonificazione'
        | 'rimodellamento'
        | 'benessere_generale';
      survey_assignment_status: 'PENDING' | 'COMPLETED' | 'EXPIRED';
      user_notification_delivery_status: 'pending' | 'sent' | 'error';
      user_notification_read_status: 'unread' | 'read';
      user_permission:
        | 'USER:READ:ALL'
        | 'USER:READ:GYM'
        | 'USER:READ:OWN'
        | 'USER:WRITE:ALL'
        | 'USER:WRITE:GYM'
        | 'USER:WRITE:OWN'
        | 'USER:DELETE:ALL'
        | 'USER:DELETE:GYM'
        | 'USER:DELETE:OWN'
        | 'GYM:READ:ALL'
        | 'GYM:READ:OWN'
        | 'GYM:WRITE:ALL'
        | 'GYM:WRITE:OWN'
        | 'GYM:DELETE:ALL'
        | 'GYM:DELETE:OWN'
        | 'MEMBERSHIP:READ:ALL'
        | 'MEMBERSHIP:READ:OWN'
        | 'MEMBERSHIP:READ:GYM'
        | 'MEMBERSHIP:WRITE:ALL'
        | 'MEMBERSHIP:WRITE:OWN'
        | 'MEMBERSHIP:WRITE:GYM'
        | 'MEMBERSHIP:DELETE:ALL'
        | 'MEMBERSHIP:DELETE:OWN'
        | 'MEMBERSHIP:DELETE:GYM'
        | 'VIDEO:READ:ALL'
        | 'VIDEO:WRITE:ALL'
        | 'VIDEO:DELETE:ALL'
        | 'VIDEO_CATEGORY:READ:ALL'
        | 'VIDEO_CATEGORY:WRITE:ALL'
        | 'VIDEO_CATEGORY:DELETE:ALL'
        | 'FAQ:READ:ALL'
        | 'FAQ:WRITE:ALL'
        | 'FAQ:DELETE:ALL'
        | 'FAQ_CATEGORY:READ:ALL'
        | 'FAQ_CATEGORY:WRITE:ALL'
        | 'FAQ_CATEGORY:DELETE:ALL'
        | 'WORKOUT:READ:ALL'
        | 'WORKOUT:READ:GYM'
        | 'WORKOUT:WRITE:ALL'
        | 'WORKOUT:WRITE:GYM'
        | 'WORKOUT:DELETE:ALL'
        | 'WORKOUT:DELETE:GYM'
        | 'DIET:READ:ALL'
        | 'DIET:READ:GYM'
        | 'DIET:WRITE:ALL'
        | 'DIET:WRITE:GYM'
        | 'DIET:DELETE:ALL'
        | 'DIET:DELETE:GYM'
        | 'RECIPE:READ:ALL'
        | 'RECIPE:READ:GYM'
        | 'RECIPE:WRITE:ALL'
        | 'RECIPE:WRITE:GYM'
        | 'RECIPE:DELETE:ALL'
        | 'RECIPE:DELETE:GYM'
        | 'VIDEO:READ:GYM'
        | 'VIDEO:WRITE:GYM'
        | 'VIDEO:DELETE:GYM'
        | 'VIDEO_CATEGORY:READ:GYM'
        | 'VIDEO_CATEGORY:WRITE:GYM'
        | 'VIDEO_CATEGORY:DELETE:GYM'
        | 'CONTENT_IMAGE:READ:ALL'
        | 'CONTENT_IMAGE:WRITE:ALL'
        | 'CONTENT_IMAGE:DELETE:ALL'
        | 'CONTENT_IMAGE:READ:GYM'
        | 'CONTENT_IMAGE:WRITE:GYM'
        | 'CONTENT_IMAGE:DELETE:GYM'
        | 'NOTIFICATION:READ:ALL'
        | 'NOTIFICATION:WRITE:ALL'
        | 'NOTIFICATION:DELETE:ALL'
        | 'SURVEY:READ:ALL'
        | 'SURVEY:WRITE:ALL'
        | 'SURVEY:DELETE:ALL'
        | 'NOTIFICATION:READ:GYM'
        | 'NOTIFICATION:WRITE:GYM'
        | 'NOTIFICATION:DELETE:GYM'
        | 'SURVEY:READ:GYM'
        | 'SURVEY:WRITE:GYM'
        | 'SURVEY:DELETE:GYM'
        | 'CHECKUP:READ:ALL'
        | 'CHECKUP:READ:OWN'
        | 'CHECKUP:READ:GYM'
        | 'CHECKUP:WRITE:ALL'
        | 'CHECKUP:WRITE:GYM'
        | 'CHECKUP:DELETE:ALL'
        | 'CHECKUP:DELETE:GYM'
        | 'EDITORIAL:READ:ALL'
        | 'EDITORIAL:WRITE:ALL'
        | 'EDITORIAL:WRITE:GYM'
        | 'FITNESS_RULES:WRITE'
        | 'CHAT:READ:OWN'
        | 'CHAT:WRITE:OWN'
        | 'CHAT:READ:GYM'
        | 'CHAT:WRITE:GYM'
        | 'CHAT:DELETE:GYM'
        | 'CHAT:READ:ALL'
        | 'CHAT:WRITE:ALL'
        | 'CHAT:DELETE:ALL'
        | 'ANAMNESIS:READ:OWN'
        | 'ANAMNESIS:WRITE:OWN'
        | 'ANAMNESIS:READ:GYM'
        | 'ANAMNESIS:WRITE:GYM'
        | 'ANAMNESIS:DELETE:GYM'
        | 'ANAMNESIS:READ:ALL'
        | 'ANAMNESIS:WRITE:ALL'
        | 'ANAMNESIS:DELETE:ALL'
        | 'WORKOUT:ASSIGN'
        | 'DIET:ASSIGN'
        | 'RECIPE:ASSIGN'
        | 'SURVEY:ASSIGN'
        | 'MEMBERSHIP:ASSIGN'
        | 'SETTINGS:READ:ALL'
        | 'SETTINGS:WRITE:ALL'
        | 'WORKOUT:READ:ASSIGNED'
        | 'DIET:READ:ASSIGNED'
        | 'RECIPE:READ:ASSIGNED'
        | 'QUICK_SHEET:READ:ALL'
        | 'QUICK_SHEET:READ:GYM'
        | 'QUICK_SHEET:WRITE:ALL'
        | 'QUICK_SHEET:WRITE:GYM'
        | 'DOCUMENT:READ:ALL'
        | 'DOCUMENT:READ:GYM'
        | 'DOCUMENT:WRITE:ALL'
        | 'DOCUMENT:WRITE:GYM'
        | 'DOCUMENT_TEMPLATE:WRITE:ALL'
        | 'DOCUMENT:MANAGE:ALL'
        | 'DOCUMENT:MANAGE:GYM'
        | 'DOCUMENT:PAPER:ALL'
        | 'DOCUMENT:PAPER:GYM'
        | 'DOCUMENT:REVOKE:ALL'
        | 'DOCUMENT:REVOKE:GYM';
      user_program_status: 'in_cura' | 'iniziato' | 'registrato';
      youtube_live_status: 'scheduled' | 'live' | 'ended' | 'canceled';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ['admin', 'operator', 'client'],
      chat_sender_type: ['user', 'operator', 'bot'],
      conversation_status: ['active', 'waiting_operator', 'archived'],
      fitness_objective: [
        'dimagrimento',
        'costruzione_muscolare',
        'mantenimento',
        '8_settimane_shock',
      ],
      flow_status_enum: ['in_flow', 'out_of_flow', 'no_checkup'],
      gender_enum: ['maschio', 'femmina', 'non_binario', 'altro', 'non_dichiarato'],
      membership_status: ['pending', 'active', 'expired', 'suspended'],
      menstrual_cycle_enum: [
        'regolare',
        'irregolare',
        'non_applicabile',
        'non_dichiarato',
        'menopausa',
        'in_menopausa',
        'preferisco_non_specificare',
      ],
      notification_status: ['draft', 'scheduled', 'sent', 'cancelled'],
      primary_goal_enum: [
        'perdita_di_grasso',
        'tonificazione',
        'rimodellamento',
        'benessere_generale',
      ],
      survey_assignment_status: ['PENDING', 'COMPLETED', 'EXPIRED'],
      user_notification_delivery_status: ['pending', 'sent', 'error'],
      user_notification_read_status: ['unread', 'read'],
      user_permission: [
        'USER:READ:ALL',
        'USER:READ:GYM',
        'USER:READ:OWN',
        'USER:WRITE:ALL',
        'USER:WRITE:GYM',
        'USER:WRITE:OWN',
        'USER:DELETE:ALL',
        'USER:DELETE:GYM',
        'USER:DELETE:OWN',
        'GYM:READ:ALL',
        'GYM:READ:OWN',
        'GYM:WRITE:ALL',
        'GYM:WRITE:OWN',
        'GYM:DELETE:ALL',
        'GYM:DELETE:OWN',
        'MEMBERSHIP:READ:ALL',
        'MEMBERSHIP:READ:OWN',
        'MEMBERSHIP:READ:GYM',
        'MEMBERSHIP:WRITE:ALL',
        'MEMBERSHIP:WRITE:OWN',
        'MEMBERSHIP:WRITE:GYM',
        'MEMBERSHIP:DELETE:ALL',
        'MEMBERSHIP:DELETE:OWN',
        'MEMBERSHIP:DELETE:GYM',
        'VIDEO:READ:ALL',
        'VIDEO:WRITE:ALL',
        'VIDEO:DELETE:ALL',
        'VIDEO_CATEGORY:READ:ALL',
        'VIDEO_CATEGORY:WRITE:ALL',
        'VIDEO_CATEGORY:DELETE:ALL',
        'FAQ:READ:ALL',
        'FAQ:WRITE:ALL',
        'FAQ:DELETE:ALL',
        'FAQ_CATEGORY:READ:ALL',
        'FAQ_CATEGORY:WRITE:ALL',
        'FAQ_CATEGORY:DELETE:ALL',
        'WORKOUT:READ:ALL',
        'WORKOUT:READ:GYM',
        'WORKOUT:WRITE:ALL',
        'WORKOUT:WRITE:GYM',
        'WORKOUT:DELETE:ALL',
        'WORKOUT:DELETE:GYM',
        'DIET:READ:ALL',
        'DIET:READ:GYM',
        'DIET:WRITE:ALL',
        'DIET:WRITE:GYM',
        'DIET:DELETE:ALL',
        'DIET:DELETE:GYM',
        'RECIPE:READ:ALL',
        'RECIPE:READ:GYM',
        'RECIPE:WRITE:ALL',
        'RECIPE:WRITE:GYM',
        'RECIPE:DELETE:ALL',
        'RECIPE:DELETE:GYM',
        'VIDEO:READ:GYM',
        'VIDEO:WRITE:GYM',
        'VIDEO:DELETE:GYM',
        'VIDEO_CATEGORY:READ:GYM',
        'VIDEO_CATEGORY:WRITE:GYM',
        'VIDEO_CATEGORY:DELETE:GYM',
        'CONTENT_IMAGE:READ:ALL',
        'CONTENT_IMAGE:WRITE:ALL',
        'CONTENT_IMAGE:DELETE:ALL',
        'CONTENT_IMAGE:READ:GYM',
        'CONTENT_IMAGE:WRITE:GYM',
        'CONTENT_IMAGE:DELETE:GYM',
        'NOTIFICATION:READ:ALL',
        'NOTIFICATION:WRITE:ALL',
        'NOTIFICATION:DELETE:ALL',
        'SURVEY:READ:ALL',
        'SURVEY:WRITE:ALL',
        'SURVEY:DELETE:ALL',
        'NOTIFICATION:READ:GYM',
        'NOTIFICATION:WRITE:GYM',
        'NOTIFICATION:DELETE:GYM',
        'SURVEY:READ:GYM',
        'SURVEY:WRITE:GYM',
        'SURVEY:DELETE:GYM',
        'CHECKUP:READ:ALL',
        'CHECKUP:READ:OWN',
        'CHECKUP:READ:GYM',
        'CHECKUP:WRITE:ALL',
        'CHECKUP:WRITE:GYM',
        'CHECKUP:DELETE:ALL',
        'CHECKUP:DELETE:GYM',
        'EDITORIAL:READ:ALL',
        'EDITORIAL:WRITE:ALL',
        'EDITORIAL:WRITE:GYM',
        'FITNESS_RULES:WRITE',
        'CHAT:READ:OWN',
        'CHAT:WRITE:OWN',
        'CHAT:READ:GYM',
        'CHAT:WRITE:GYM',
        'CHAT:DELETE:GYM',
        'CHAT:READ:ALL',
        'CHAT:WRITE:ALL',
        'CHAT:DELETE:ALL',
        'ANAMNESIS:READ:OWN',
        'ANAMNESIS:WRITE:OWN',
        'ANAMNESIS:READ:GYM',
        'ANAMNESIS:WRITE:GYM',
        'ANAMNESIS:DELETE:GYM',
        'ANAMNESIS:READ:ALL',
        'ANAMNESIS:WRITE:ALL',
        'ANAMNESIS:DELETE:ALL',
        'WORKOUT:ASSIGN',
        'DIET:ASSIGN',
        'RECIPE:ASSIGN',
        'SURVEY:ASSIGN',
        'MEMBERSHIP:ASSIGN',
        'SETTINGS:READ:ALL',
        'SETTINGS:WRITE:ALL',
        'WORKOUT:READ:ASSIGNED',
        'DIET:READ:ASSIGNED',
        'RECIPE:READ:ASSIGNED',
        'QUICK_SHEET:READ:ALL',
        'QUICK_SHEET:READ:GYM',
        'QUICK_SHEET:WRITE:ALL',
        'QUICK_SHEET:WRITE:GYM',
        'DOCUMENT:READ:ALL',
        'DOCUMENT:READ:GYM',
        'DOCUMENT:WRITE:ALL',
        'DOCUMENT:WRITE:GYM',
        'DOCUMENT_TEMPLATE:WRITE:ALL',
        'DOCUMENT:MANAGE:ALL',
        'DOCUMENT:MANAGE:GYM',
        'DOCUMENT:PAPER:ALL',
        'DOCUMENT:PAPER:GYM',
        'DOCUMENT:REVOKE:ALL',
        'DOCUMENT:REVOKE:GYM',
      ],
      user_program_status: ['in_cura', 'iniziato', 'registrato'],
      youtube_live_status: ['scheduled', 'live', 'ended', 'canceled'],
    },
  },
} as const;
