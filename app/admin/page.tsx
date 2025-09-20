import { authOption } from '@/libs/next-auth';
import { getServerSession } from 'next-auth';
import { notFound } from 'next/navigation';

const Admin = async () => {
  const session = await getServerSession(authOption);
  if (session?.user.userRole !== 'ADMIN') notFound();

  return <div>admin</div>;
};

export default Admin;
