-- Menswear categories and starter Journal stories. Safe to re-run.
insert into categories (tenant_id, name, handle, description, position)
select t.id, c.name, c.handle, c.description, c.position from tenants t,
(values
  ('New Arrivals', 'new-arrivals', 'The latest gear through the door.', 0),
  ('Best Sellers', 'best-sellers', 'The pieces that get picked up most.', 1),
  ('Tees', 'tees', 'Band-style and logo tees made to wear in.', 2),
  ('Jackets', 'jackets', 'Leather and denim layers.', 3),
  ('Denim', 'denim', 'Jeans and vests in black and washed tones.', 4),
  ('Accessories', 'accessories', 'Chains, rings, belts and the finishing hardware.', 5)
) as c(name, handle, description, position)
where t.slug = 'beach-footprints-demo'
on conflict (tenant_id, handle) do nothing;

insert into blog_posts (tenant_id, slug, title, category, excerpt, status, content)
select t.id, s.slug, s.title, s.category, s.excerpt, 'PUBLISHED', s.content from tenants t,
(values
  ('how-to-wear-a-leather-jacket', 'How to Wear a Leather Jacket', 'Style', 'One jacket, three ways, and none of them trying too hard.', $md$A leather jacket does most of the work for you. Keep everything around it simple.

## Start with the basics

A plain or band tee, dark jeans and boots. That is the whole outfit, and it has been working for decades.

## Turn it up for a show

Go black on black: black tee, black denim, black boots. Add one chain or a couple of rings and stop there.

## Dress it down

Swap the boots for worn sneakers and leave the jacket open. It should look like you grabbed it on the way out.

## Get the fit right

The shoulder seams should sit on your shoulders and you should be able to reach forward without the back pulling. Leave room for a tee, or a light layer if you ride or run cold.$md$),
  ('looking-after-leather-and-black-denim', 'Looking After Leather and Black Denim', 'Care', 'Keep black black and leather supple with a few simple habits.', $md$Good gear gets better with wear, as long as you don't wreck it in the wash.

## Black denim

Wash it less often than you think. When you do, turn it inside out, use cold water and a mild detergent, and hang it to dry out of the sun.

## Band tees

Inside out, cold wash, no tumble dryer. Heat is what cracks printed graphics.

## Leather

Never machine wash it. Wipe off dirt with a damp cloth, let it dry away from heaters and use a leather conditioner now and then. Check the care label first, and test any product on a hidden spot.

## Storage

Hang jackets on a wide hanger with room to breathe. Plastic covers trap moisture.$md$),
  ('building-a-rock-wardrobe', 'Building a Rock Wardrobe That Lasts', 'Style', 'The few pieces that carry everything else.', $md$You don't need a wardrobe full of statement pieces. You need a handful that work together.

## The foundation

- Two pairs of dark jeans
- A few tees in black, white and faded prints
- A denim jacket or vest
- A leather jacket
- A pair of solid boots

## The hardware

A chain, a ring or two and a good belt. Pick pieces you will wear every day, not ones that stay in a drawer.

## Buy slowly

Add one thing at a time and wear it hard before you add the next. The best wardrobes look lived in because they are.$md$)
) as s(slug, title, category, excerpt, content)
where t.slug = 'beach-footprints-demo'
on conflict (tenant_id, slug) do nothing;
