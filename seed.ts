import { db } from '@/lib/db';
import { BLOG_POSTS, CASE_STUDIES } from '@/lib/constants';

async function seed() {
  console.log('🌱 Seeding database...\n');

  // Seed blog posts
  console.log('📝 Seeding blog posts...');
  for (const post of BLOG_POSTS) {
    await db.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        published: post.published,
      },
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        published: post.published,
      },
    });
    console.log(`  ✅ Blog: ${post.title}`);
  }

  // Seed case studies
  console.log('\n📋 Seeding case studies...');
  for (const cs of CASE_STUDIES) {
    await db.caseStudy.upsert({
      where: { slug: cs.slug },
      update: {
        title: cs.title,
        summary: cs.summary,
        initialSituation: cs.initialSituation,
        objective: cs.objective,
        strategy: cs.strategy,
        structureImplemented: cs.structureImplemented,
        result: cs.result,
        complianceNote: cs.complianceNote,
        published: true,
      },
      create: {
        slug: cs.slug,
        title: cs.title,
        summary: cs.summary,
        initialSituation: cs.initialSituation,
        objective: cs.objective,
        strategy: cs.strategy,
        structureImplemented: cs.structureImplemented,
        result: cs.result,
        complianceNote: cs.complianceNote,
        published: true,
      },
    });
    console.log(`  ✅ Case Study: ${cs.title}`);
  }

  // Seed admin user
  console.log('\n🔑 Seeding admin user...');
  await db.adminUser.upsert({
    where: { email: 'admin@optimise.com' },
    update: {},
    create: {
      email: 'admin@optimise.com',
      password: 'optimise2024', // In production, this should be hashed
    },
  });
  console.log('  ✅ Admin user: admin@optimise.com');

  console.log('\n✨ Seed completed successfully!');
  await db.$disconnect();
}

seed().catch((error) => {
  console.error('❌ Seed error:', error);
  db.$disconnect();
  process.exit(1);
});
