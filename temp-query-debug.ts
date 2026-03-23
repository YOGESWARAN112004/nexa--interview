import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';
dotenv.config();

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Defined' : 'Undefined');
  try {
    const count = await prisma.interview.count();
    console.log('Total interviews:', count);
    
    const completedWithoutTranscript = await prisma.interview.findMany({
      where: {
        status: 'COMPLETED',
        transcript: null
      },
      include: {
        application: {
          include: {
            user: true
          }
        }
      }
    });
    
    console.log('Completed interviews without transcript:', completedWithoutTranscript.length);
    console.log(JSON.stringify(completedWithoutTranscript, null, 2));
  } catch (error) {
    console.error('Error querying database:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
