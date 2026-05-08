import Link from 'next/link';

const Homepage = () => {
  return (
    <div className='flex items-center justify-center flex-wrap h-screen gap-4'>
      <Link
        href={'/admin'}
        className='flex items-center bg-blue-600 text-white justify-center lg:justify-start gap-4 py-2 md:px-2 rounded-md'>
        Admin
      </Link>
      <Link
        href={'/teacher'}
        className='flex items-center bg-blue-600 text-white justify-center lg:justify-start gap-4 py-2 md:px-2 rounded-md'>
        Teacher
      </Link>
      <Link
        href={'/student'}
        className='flex items-center bg-blue-600 text-white justify-center lg:justify-start gap-4 py-2 md:px-2 rounded-md'>
        Student
      </Link>
      <Link
        href={'/parent'}
        className='flex items-center bg-blue-600 text-white justify-center lg:justify-start gap-4 py-2 md:px-2 rounded-md'>
        Parent
      </Link>
    </div>
  );
};

export default Homepage;
