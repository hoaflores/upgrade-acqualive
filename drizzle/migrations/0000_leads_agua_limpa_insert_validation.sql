DROP POLICY IF EXISTS "Qualquer visitante pode enviar contato" ON public.leads_agua_limpa;
CREATE POLICY "Qualquer visitante pode enviar contato"
ON public.leads_agua_limpa FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(nome)) BETWEEN 2 AND 120
  AND char_length(regexp_replace(telefone, '\D', '', 'g')) BETWEEN 10 AND 13
  AND (email IS NULL OR (char_length(email) <= 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'))
  AND (cidade IS NULL OR char_length(cidade) <= 120)
  AND (mensagem IS NULL OR char_length(mensagem) <= 2000)
  AND (origem IS NULL OR char_length(origem) <= 80)
);