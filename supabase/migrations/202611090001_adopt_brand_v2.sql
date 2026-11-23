begin;

update public.restaurants
set
  logo_url = '',
  app_icon_url = '',
  favicon_url = ''
where public_slug = 'bahloul-grill';

commit;
