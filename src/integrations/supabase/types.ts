export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      aulas: {
        Row: {
          amostra_gratis: boolean
          created_at: string
          descricao: string | null
          duracao_seg: number
          id: string
          material_url: string | null
          modulo_id: string
          ordem: number
          thumb_url: string | null
          titulo: string
          updated_at: string
          video_id: string | null
          video_provider: string
        }
        ComputedFields: never
        Insert: {
          amostra_gratis?: boolean
          created_at?: string
          descricao?: string | null
          duracao_seg?: number
          id?: string
          material_url?: string | null
          modulo_id: string
          ordem?: number
          thumb_url?: string | null
          titulo: string
          updated_at?: string
          video_id?: string | null
          video_provider?: string
        }
        Update: {
          amostra_gratis?: boolean
          created_at?: string
          descricao?: string | null
          duracao_seg?: number
          id?: string
          material_url?: string | null
          modulo_id?: string
          ordem?: number
          thumb_url?: string | null
          titulo?: string
          updated_at?: string
          video_id?: string | null
          video_provider?: string
        }
        Relationships: [
          {
            foreignKeyName: "aulas_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "modulos"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos: {
        Row: {
          banner_url: string | null
          capa_url: string | null
          categoria: string
          checkout_url: string | null
          created_at: string
          descricao: string | null
          destaque: boolean
          gratuito: boolean
          id: string
          nivel: string
          ordem: number
          preco_centavos: number
          publicado: boolean
          slug: string
          subtitulo: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          capa_url?: string | null
          categoria?: string
          checkout_url?: string | null
          created_at?: string
          descricao?: string | null
          destaque?: boolean
          gratuito?: boolean
          id?: string
          nivel?: string
          ordem?: number
          preco_centavos?: number
          publicado?: boolean
          slug: string
          subtitulo?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          banner_url?: string | null
          capa_url?: string | null
          categoria?: string
          checkout_url?: string | null
          created_at?: string
          descricao?: string | null
          destaque?: boolean
          gratuito?: boolean
          id?: string
          nivel?: string
          ordem?: number
          preco_centavos?: number
          publicado?: boolean
          slug?: string
          subtitulo?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      demanda_anexos: {
        Row: {
          created_at: string
          demanda_id: string
          id: string
          nome_arquivo: string
          storage_path: string
          tamanho_bytes: number | null
          tipo_mime: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demanda_id: string
          id?: string
          nome_arquivo: string
          storage_path: string
          tamanho_bytes?: number | null
          tipo_mime?: string | null
        }
        Update: {
          created_at?: string
          demanda_id?: string
          id?: string
          nome_arquivo?: string
          storage_path?: string
          tamanho_bytes?: number | null
          tipo_mime?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "demanda_anexos_demanda_id_fkey"
            columns: ["demanda_id"]
            isOneToOne: false
            referencedRelation: "demandas"
            referencedColumns: ["id"]
          },
        ]
      }
      demanda_atividades: {
        Row: {
          autor: string | null
          campo: string | null
          created_at: string
          demanda_id: string
          detalhes: string | null
          id: string
          tipo: string
          valor_anterior: string | null
          valor_novo: string | null
        }
        ComputedFields: never
        Insert: {
          autor?: string | null
          campo?: string | null
          created_at?: string
          demanda_id: string
          detalhes?: string | null
          id?: string
          tipo: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Update: {
          autor?: string | null
          campo?: string | null
          created_at?: string
          demanda_id?: string
          detalhes?: string | null
          id?: string
          tipo?: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Relationships: []
      }
      demanda_comentarios: {
        Row: {
          autor: string
          created_at: string
          demanda_id: string
          id: string
          texto: string
        }
        ComputedFields: never
        Insert: {
          autor: string
          created_at?: string
          demanda_id: string
          id?: string
          texto: string
        }
        Update: {
          autor?: string
          created_at?: string
          demanda_id?: string
          id?: string
          texto?: string
        }
        Relationships: [
          {
            foreignKeyName: "demanda_comentarios_demanda_id_fkey"
            columns: ["demanda_id"]
            isOneToOne: false
            referencedRelation: "demandas"
            referencedColumns: ["id"]
          },
        ]
      }
      demanda_status_log: {
        Row: {
          alterado_por: string | null
          created_at: string
          demanda_id: string
          id: string
          observacao: string | null
          status_anterior: string | null
          status_novo: string
        }
        ComputedFields: never
        Insert: {
          alterado_por?: string | null
          created_at?: string
          demanda_id: string
          id?: string
          observacao?: string | null
          status_anterior?: string | null
          status_novo: string
        }
        Update: {
          alterado_por?: string | null
          created_at?: string
          demanda_id?: string
          id?: string
          observacao?: string | null
          status_anterior?: string | null
          status_novo?: string
        }
        Relationships: []
      }
      demandas: {
        Row: {
          briefing: string
          concluida_em: string | null
          created_at: string
          data_entrega_interna: string | null
          data_inicio_prevista: string | null
          emails_extras: string[] | null
          frequencia: string
          id: string
          links_referencia: string | null
          ordem_prioridade: number | null
          prazo_esperado: string
          prazo_estimado_dias: number | null
          prioridade: string
          protocolo: string
          responsavel: string | null
          solicitante: string
          solicitante_email: string
          status: string
          tipo: string
          titulo: string
          updated_at: string
          velocidade: string
        }
        ComputedFields: never
        Insert: {
          briefing: string
          concluida_em?: string | null
          created_at?: string
          data_entrega_interna?: string | null
          data_inicio_prevista?: string | null
          emails_extras?: string[] | null
          frequencia?: string
          id?: string
          links_referencia?: string | null
          ordem_prioridade?: number | null
          prazo_esperado: string
          prazo_estimado_dias?: number | null
          prioridade?: string
          protocolo?: string
          responsavel?: string | null
          solicitante: string
          solicitante_email: string
          status?: string
          tipo: string
          titulo: string
          updated_at?: string
          velocidade?: string
        }
        Update: {
          briefing?: string
          concluida_em?: string | null
          created_at?: string
          data_entrega_interna?: string | null
          data_inicio_prevista?: string | null
          emails_extras?: string[] | null
          frequencia?: string
          id?: string
          links_referencia?: string | null
          ordem_prioridade?: number | null
          prazo_esperado?: string
          prazo_estimado_dias?: number | null
          prioridade?: string
          protocolo?: string
          responsavel?: string | null
          solicitante?: string
          solicitante_email?: string
          status?: string
          tipo?: string
          titulo?: string
          updated_at?: string
          velocidade?: string
        }
        Relationships: []
      }
      feed_posts: {
        Row: {
          autor_nome: string
          categoria: string
          conteudo: string
          created_at: string
          fixado: boolean
          id: string
          imagem_url: string | null
          link_url: string | null
          publicado: boolean
          resumo: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor_nome?: string
          categoria?: string
          conteudo?: string
          created_at?: string
          fixado?: boolean
          id?: string
          imagem_url?: string | null
          link_url?: string | null
          publicado?: boolean
          resumo?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          autor_nome?: string
          categoria?: string
          conteudo?: string
          created_at?: string
          fixado?: boolean
          id?: string
          imagem_url?: string | null
          link_url?: string | null
          publicado?: boolean
          resumo?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      forum_respostas: {
        Row: {
          autor_id: string
          autor_nome: string
          conteudo: string
          created_at: string
          id: string
          topico_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          autor_nome?: string
          conteudo: string
          created_at?: string
          id?: string
          topico_id: string
          updated_at?: string
        }
        Update: {
          autor_id?: string
          autor_nome?: string
          conteudo?: string
          created_at?: string
          id?: string
          topico_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_respostas_topico_id_fkey"
            columns: ["topico_id"]
            isOneToOne: false
            referencedRelation: "forum_topicos"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_topicos: {
        Row: {
          autor_id: string
          autor_nome: string
          categoria: string
          conteudo: string
          created_at: string
          fechado: boolean
          fixado: boolean
          id: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          autor_nome?: string
          categoria?: string
          conteudo: string
          created_at?: string
          fechado?: boolean
          fixado?: boolean
          id?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          autor_id?: string
          autor_nome?: string
          categoria?: string
          conteudo?: string
          created_at?: string
          fechado?: boolean
          fixado?: boolean
          id?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      franqueados: {
        Row: {
          ativo: boolean
          cidade: string
          created_at: string
          email: string | null
          estado: string
          foto: string | null
          horario_atendimento: string | null
          id: string
          instagram: string | null
          lat: number
          lng: number
          nome: string
          observacoes: string | null
          telefone: string | null
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cidade: string
          created_at?: string
          email?: string | null
          estado: string
          foto?: string | null
          horario_atendimento?: string | null
          id?: string
          instagram?: string | null
          lat: number
          lng: number
          nome: string
          observacoes?: string | null
          telefone?: string | null
          updated_at?: string
          whatsapp: string
        }
        Update: {
          ativo?: boolean
          cidade?: string
          created_at?: string
          email?: string | null
          estado?: string
          foto?: string | null
          horario_atendimento?: string | null
          id?: string
          instagram?: string | null
          lat?: number
          lng?: number
          nome?: string
          observacoes?: string | null
          telefone?: string | null
          updated_at?: string
          whatsapp?: string
        }
        Relationships: []
      }
      leads_agua_limpa: {
        Row: {
          cidade: string | null
          created_at: string
          email: string | null
          id: string
          mensagem: string | null
          nome: string
          origem: string | null
          telefone: string
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          created_at?: string
          email?: string | null
          id?: string
          mensagem?: string | null
          nome: string
          origem?: string | null
          telefone: string
        }
        Update: {
          cidade?: string | null
          created_at?: string
          email?: string | null
          id?: string
          mensagem?: string | null
          nome?: string
          origem?: string | null
          telefone?: string
        }
        Relationships: []
      }
      leads_empresas: {
        Row: {
          cidade: string | null
          colaboradores: string | null
          created_at: string
          economia_estimada: number | null
          email: string
          empresa: string
          galoes_mes: number | null
          id: string
          mensagem: string | null
          nome: string
          objetivo: string | null
          origem: string | null
          segmento: string | null
          telefone: string
          unidades: string | null
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          colaboradores?: string | null
          created_at?: string
          economia_estimada?: number | null
          email: string
          empresa: string
          galoes_mes?: number | null
          id?: string
          mensagem?: string | null
          nome: string
          objetivo?: string | null
          origem?: string | null
          segmento?: string | null
          telefone: string
          unidades?: string | null
        }
        Update: {
          cidade?: string | null
          colaboradores?: string | null
          created_at?: string
          economia_estimada?: number | null
          email?: string
          empresa?: string
          galoes_mes?: number | null
          id?: string
          mensagem?: string | null
          nome?: string
          objetivo?: string | null
          origem?: string | null
          segmento?: string | null
          telefone?: string
          unidades?: string | null
        }
        Relationships: []
      }
      leads_quiz: {
        Row: {
          acertos: number | null
          created_at: string
          email: string | null
          id: string
          nome: string
          origem: string | null
          telefone: string
          total: number | null
        }
        ComputedFields: never
        Insert: {
          acertos?: number | null
          created_at?: string
          email?: string | null
          id?: string
          nome: string
          origem?: string | null
          telefone: string
          total?: number | null
        }
        Update: {
          acertos?: number | null
          created_at?: string
          email?: string | null
          id?: string
          nome?: string
          origem?: string | null
          telefone?: string
          total?: number | null
        }
        Relationships: []
      }
      matriculas: {
        Row: {
          ativa: boolean
          created_at: string
          curso_id: string
          expira_em: string | null
          id: string
          origem: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          created_at?: string
          curso_id: string
          expira_em?: string | null
          id?: string
          origem?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ativa?: boolean
          created_at?: string
          curso_id?: string
          expira_em?: string | null
          id?: string
          origem?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "matriculas_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      membros: {
        Row: {
          avatar_url: string | null
          bio: string | null
          cidade: string | null
          created_at: string
          email: string
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          cidade?: string | null
          created_at?: string
          email?: string
          id: string
          nome?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          cidade?: string | null
          created_at?: string
          email?: string
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      modulos: {
        Row: {
          created_at: string
          curso_id: string
          descricao: string | null
          id: string
          ordem: number
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          curso_id: string
          descricao?: string | null
          id?: string
          ordem?: number
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          curso_id?: string
          descricao?: string | null
          id?: string
          ordem?: number
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "modulos_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      produtos: {
        Row: {
          ativo: boolean
          categoria: string
          checkout_url: string | null
          created_at: string
          descricao: string | null
          destaque: boolean
          id: string
          imagem_url: string | null
          nome: string
          ordem: number
          preco_centavos: number
          preco_de_centavos: number | null
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria?: string
          checkout_url?: string | null
          created_at?: string
          descricao?: string | null
          destaque?: boolean
          id?: string
          imagem_url?: string | null
          nome: string
          ordem?: number
          preco_centavos?: number
          preco_de_centavos?: number | null
          slug: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          categoria?: string
          checkout_url?: string | null
          created_at?: string
          descricao?: string | null
          destaque?: boolean
          id?: string
          imagem_url?: string | null
          nome?: string
          ordem?: number
          preco_centavos?: number
          preco_de_centavos?: number | null
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          aprovado: boolean
          created_at: string
          email: string
          funcao: string | null
          id: string
          is_master: boolean
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aprovado?: boolean
          created_at?: string
          email: string
          funcao?: string | null
          id: string
          is_master?: boolean
          nome?: string
          updated_at?: string
        }
        Update: {
          aprovado?: boolean
          created_at?: string
          email?: string
          funcao?: string | null
          id?: string
          is_master?: boolean
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      progresso_aulas: {
        Row: {
          aula_id: string
          concluida: boolean
          created_at: string
          id: string
          segundos_assistidos: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aula_id: string
          concluida?: boolean
          created_at?: string
          id?: string
          segundos_assistidos?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          aula_id?: string
          concluida?: boolean
          created_at?: string
          id?: string
          segundos_assistidos?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "progresso_aulas_aula_id_fkey"
            columns: ["aula_id"]
            isOneToOne: false
            referencedRelation: "aulas"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      franqueados_publicos: {
        Row: {
          cidade: string | null
          estado: string | null
          foto: string | null
          horario_atendimento: string | null
          id: string | null
          instagram: string | null
          lat: number | null
          lng: number | null
          nome: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          estado?: string | null
          foto?: string | null
          horario_atendimento?: string | null
          id?: string | null
          instagram?: string | null
          lat?: number | null
          lng?: number | null
          nome?: string | null
          whatsapp?: string | null
        }
        Update: {
          cidade?: string | null
          estado?: string | null
          foto?: string | null
          horario_atendimento?: string | null
          id?: string | null
          instagram?: string | null
          lat?: number | null
          lng?: number | null
          nome?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      gerar_protocolo_demanda: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      tem_acesso_painel: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "operador"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "operador"],
    },
  },
} as const
