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
        status: 'COMPLETED'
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
      },
      take: 20
    });

    console.log(`Found ${interviews.length} COMPLETED interviews recently.`);
    
    interviews.forEach(i => {
      const transcriptStr = JSON.stringify(i.transcript);
      const isMissing = !i.transcript || (Array.isArray(i.transcript) && i.transcript.length === 0) || transcriptStr === '[]';
      
      console.log(`User: ${i.application.user.name} | Email: ${i.application.user.email}`);
      console.log(`- ID: ${i.id}`);
      console.log(`- Transcript length: ${Array.isArray(i.transcript) ? i.transcript.length : 'N/A'}`);
      console.log(`- Transcript looks empty: ${isMissing}`);
      console.log(`- Updated At: ${i.updatedAt}`);
      console.log(`---`);
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
