import { useRouter } from 'next/router';
import { useState as useReactState, useEffect as useReactEffect } from 'react';
import Layout from '../../components/Layout';
import NoticeForm from '../../components/NoticeForm';

export default function EditNotice() {
  const router = useRouter();
  const { id } = router.query;
  const [initialData, setInitialData] = useReactState(null);
  const [loading, setLoading] = useReactState(true);
  const [error, setError] = useReactState('');

  useReactEffect(() => {
    if (!router.isReady) return;
    
    if (!id) {
      setError('Notice ID is missing');
      setLoading(false);
      return;
    }

    const fetchNotice = async () => {
      try {
        const res = await fetch(`/api/notices/${id}`);
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error('Notice not found');
          }
          throw new Error('Failed to fetch notice');
        }
        const data = await res.json();
        setInitialData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNotice();
  }, [router.isReady, id]);

  return (
    <Layout title="Notice Board - Edit Notice">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight transition-colors duration-200">Edit Notice</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400 transition-colors duration-200">Update the details of the notice below.</p>
      </div>

      {error ? (
        <div className="p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg border border-red-200 dark:border-red-800">
          {error}
        </div>
      ) : loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400"></div>
        </div>
      ) : initialData ? (
        <NoticeForm initialData={initialData} />
      ) : null}
    </Layout>
  );
}
