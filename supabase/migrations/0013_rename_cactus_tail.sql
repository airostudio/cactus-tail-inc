-- Rename the store from Mira & Muse to Cactus Tail Inc. The tenant slug is unchanged.
update tenants set name = 'Cactus Tail Inc' where slug = 'beach-footprints-demo';

update tenant_settings
set brand_name = 'Cactus Tail Inc',
    seo_title_default = replace(seo_title_default, 'Mira & Muse', 'Cactus Tail Inc')
where tenant_id = (select id from tenants where slug = 'beach-footprints-demo');

-- Journal stories (inserted by 0011).
update blog_posts
set title = replace(replace(title, 'The Mira Journal', 'The Cactus Tail Journal'), 'Mira & Muse', 'Cactus Tail Inc'),
    excerpt = replace(replace(excerpt, 'The Mira Journal', 'The Cactus Tail Journal'), 'Mira & Muse', 'Cactus Tail Inc'),
    content = replace(replace(content, 'The Mira Journal', 'The Cactus Tail Journal'), 'Mira & Muse', 'Cactus Tail Inc')
where tenant_id = (select id from tenants where slug = 'beach-footprints-demo');
