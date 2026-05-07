-- ────────────────────────────────────────────────────────────────
-- MoodLog — Amis : recherche par email sécurisée
-- ────────────────────────────────────────────────────────────────

-- Fonction SECURITY DEFINER pour chercher un utilisateur par email
-- sans exposer tous les emails à travers la RLS.
-- Retourne uniquement les champs non-sensibles (pas l'email).
create or replace function public.find_user_by_email(p_email text)
returns table(id uuid, name text, avatar_url text)
language sql
security definer
stable
as $$
  select id, name, avatar_url
  from public.profiles
  where lower(trim(email)) = lower(trim(p_email))
    and id != auth.uid()
  limit 1;
$$;

-- Vérifie si une demande d'ami existe déjà entre deux utilisateurs
create or replace function public.friendship_exists(p_other_id uuid)
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.friendships
    where (requester_id = auth.uid() and receiver_id = p_other_id)
       or (requester_id = p_other_id and receiver_id = auth.uid())
  );
$$;
