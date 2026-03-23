import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DIRECT_URL,
    },
  },
});

async function main() {
  try {
    const interviews = await prisma.interview.findMany({
      where: {
        status: 'COMPLETED',
        transcript: {
          equals: null
        }
      },
      include: {
        application: {
          include: {
            user: true
          }
        }
      },
      orderBy: {
        updatedAt: 'desc',
      }
    });

    console.log(`Found ${interviews.length} COMPLETED interviews with NULL transcripts.`);
    
    interviews.forEach(i => {
      console.log(`User: ${i.application.user.name} | Email: ${i.application.user.email} | ID: ${i.id}`);
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
