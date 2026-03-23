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
        OR: [
          { status: 'COMPLETED' },
          { status: 'FAILED' }
        ]
      },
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
        updatedAt: 'desc',
      },
      take: 10
    });

    console.log(`Found ${interviews.length} recent completed/failed interviews.`);
    
    interviews.forEach(i => {
      console.log(`---`);
      console.log(`ID: ${i.id}`);
      console.log(`User: ${i.application.user.name}`);
      console.log(`Status: ${i.status}`);
      console.log(`Transcript type: ${typeof i.transcript}`);
      console.log(`Transcript value: ${JSON.stringify(i.transcript)}`);
      console.log(`Vapi Call ID: ${i.vapiCallId}`);
      console.log(`Updated At: ${i.updatedAt}`);
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
