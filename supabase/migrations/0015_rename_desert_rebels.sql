-- Rename the store to Desert Rebels. Safe to re-run.
update tenants set name = 'Desert Rebels' where slug = 'beach-footprints-demo';
update tenant_settings set brand_name = 'Desert Rebels', seo_title_default = 'Desert Rebels'
where tenant_id = (select id from tenants where slug = 'beach-footprints-demo');
