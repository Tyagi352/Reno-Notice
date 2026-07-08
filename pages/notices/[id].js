import { useRouter } from 'next/router';
import { useState as useReactState, useEffect as useReactEffect } from 'react';
import Link from 'next/link';
import Layout from '../../components/Layout';
import toast from 'react-hot-toast';

export default function NoticeDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [notice, setNotice] = useReactState(null);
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
        setNotice(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNotice();
  }, [router.isReady, id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this notice?')) return;
    try {
      const res = await fetch(`/api/notices/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete notice');
      toast.success('Notice deleted successfully');
      router.push('/');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <Layout title={notice ? `${notice.title} - Notice Board` : 'Notice Board'}>
      <div className="mb-6">
        <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to notices
        </Link>
      </div>

      {error ? (
        <div className="p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg border border-red-200 dark:border-red-800">
          {error}
        </div>
      ) : loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400"></div>
        </div>
      ) : notice ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors duration-200">
          {notice.image && (
            <div className="w-full h-64 md:h-96 bg-gray-100 dark:bg-gray-700 overflow-hidden">
              <img src={notice.image} alt={notice.title} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-2 flex-wrap">
                {notice.priority === 'urgent' && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                    Urgent
                  </span>
                )}
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900 dark:text-blue-200 capitalize border border-blue-100 dark:border-blue-800">
                  {notice.category}
                </span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap ml-4">
                {new Date(notice.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
            
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-6">
              {notice.title}
            </h1>
            
            <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {notice.body}
            </div>

            <div className="flex gap-4 mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
              <Link 
                href={`/edit/${notice.id}`}
                className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Edit Notice
              </Link>
              <button 
                onClick={handleDelete}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
              >
                Delete Notice
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </Layout>
  );
}
