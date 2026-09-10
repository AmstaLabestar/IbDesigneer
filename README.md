# IB Designeer — Portfolio

Portfolio + back-office admin (React + Vite + Tailwind + Supabase).

## Demarrage

```bash
npm install
cp .env.example .env   # puis renseigner les valeurs
npm run dev
```

Scripts disponibles :

| Script | Role |
| --- | --- |
| `npm run dev` | serveur de developpement |
| `npm run build` | build de production dans `dist/` |
| `npm run preview` | previsualise le build |
| `npm run typecheck` | verification TypeScript |

## Configuration Supabase

Le fichier `.env` (jamais commite) doit contenir :

```
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<cle publishable ou anon>
```

Vite n'expose que les variables prefixees `VITE_`, et il faut **relancer
`npm run dev` apres chaque modification du `.env`**.

> Ne jamais mettre la `service_role` key ici : ce fichier est embarque dans le
> bundle envoye au navigateur.

## Schema attendu en base

Le code est aligne sur le schema reellement deploye. Toute divergence de nom de
colonne casse le back-office.

### `public.projects`

| Colonne | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK, `gen_random_uuid()` |
| `title` | text | NOT NULL, `char_length(btrim(title)) > 0` |
| `category` | text | NOT NULL, non vide |
| `summary` | text | NOT NULL, non vide — expose sous le nom `description` cote app |
| `image_url` | text | NOT NULL, URL publique du bucket |
| `image_path` | text | nullable, chemin dans le bucket (pour la suppression) |
| `featured` | boolean | defaut `false` |
| `created_at` / `updated_at` | timestamptz | defaut `now()` |

### `public.messages` (formulaire de contact)

| Colonne | Type | Notes |
| --- | --- | --- |
| `id` | uuid | PK |
| `name` | text | NOT NULL, non vide |
| `email` | text | NOT NULL, validee par regex |
| `phone` | text | nullable |
| `service` | text | **NOT NULL** — envoye par le formulaire |
| `message` | text | NOT NULL, non vide |
| `read` | boolean | defaut `false` |
| `created_at` | timestamptz | defaut `now()` |

### Stockage

Bucket public **`portfolio-assets`** — 5 Mo max par fichier, types autorises :
`image/jpeg`, `image/png`, `image/webp`, `image/avif`, `image/gif`,
`image/svg+xml`. Les images de projets sont rangees sous `projects/`.

## Droits admin

Les droits ne viennent **pas** d'une liste d'emails cote client : un compte est
admin si son `auth.uid()` figure dans `public.admins`. La fonction
`public.is_admin()` (SECURITY DEFINER) sert a la fois aux policies RLS et a
l'application, via `supabase.rpc("is_admin")`.

Pour promouvoir un compte existant :

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'adresse@exemple.com'
on conflict do nothing;
```

Pour retirer les droits :

```sql
delete from public.admins
where user_id = (select id from auth.users where email = 'adresse@exemple.com');
```

### Policies RLS en place

- `projects` : lecture publique (`anon` + `authenticated`) ; insert / update /
  delete reserves a `is_admin()`.
- `messages` : insert public (formulaire de contact) ; lecture, update et delete
  reserves a `is_admin()`.
- `storage.objects` sur `portfolio-assets` : lecture publique ; insert / update /
  delete reserves a `is_admin()`.

## Design d'origine

Maquette Figma : https://www.figma.com/design/fjWz9AtbteeQquyTRKkdSx/Portfolio-website-design
