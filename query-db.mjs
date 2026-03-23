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
      include: {
        application: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    console.log('--- INTERVIEWS ---');
    interviews.forEach((interview) => {
      console.log(`ID: ${interview.id}`);
      console.log(`User: ${interview.application.user.name} (${interview.application.user.email})`);
      console.log(`Status: ${interview.status}`);
      console.log(`Has Transcript: ${!!interview.transcript}`);
      console.log(`Vapi Call ID: ${interview.vapiCallId}`);
      console.log(`Created At: ${interview.createdAt}`);
      console.log('------------------');
    });

    const missingTranscripts = interviews.filter(i => i.status === 'COMPLETED' && !i.transcript);
    console.log(`\nFound ${missingTranscripts.length} COMPLETED interviews without transcripts.`);
    if (missingTranscripts.length > 0) {
      console.log('\nDetails of missing transcripts:');
      console.log(JSON.stringify(missingTranscripts, null, 2));
    }

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
