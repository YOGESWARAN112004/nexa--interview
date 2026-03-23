import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const interviews = await prisma.interview.findMany({
    include: {
      application: {
        include: {
          user: true
        }
      }
    }
  });
  console.log(JSON.stringify(interviews, null, 2));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
