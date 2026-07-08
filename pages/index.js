import { useState as useReactState, useEffect as useReactEffect, useRef as useReactRef, useCallback as useReactCallback } from 'react';
import Layout from '../components/Layout';
import NoticeCard from '../components/NoticeCard';
import toast from 'react-hot-toast';

export default function Home() {
  const [notices, setNotices] = useReactState([]);
  const [loading, setLoading] = useReactState(true);
  const [error, setError] = useReactState('');
  const [nextCursor, setNextCursor] = useReactState(null);
  const [loadingMore, setLoadingMore] = useReactState(false);
  const observer = useReactRef();

  const fetchNotices = async (cursor = null) => {
    try {
      if (cursor) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      
      const url = cursor ? `/api/notices?cursor=${cursor}` : '/api/notices';
      const res = await fetch(url);
      
      if (!res.ok) {
        throw new Error('Failed to fetch notices');
      }
      
      const data = await res.json();
      
      if (cursor) {
        setNotices((prev) => [...prev, ...data.data]);
      } else {
        setNotices(data.data);
      }
      
      setNextCursor(data.nextCursor);
    } catch (err) {
      if (!cursor) {
        setError(err.message);
      } else {
        toast.error('Failed to load more notices');
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useReactEffect(() => {
    fetchNotices();
  }, []);

  const lastNoticeElementRef = useReactCallback((node) => {
    if (loading || loadingMore) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && nextCursor) {
        fetchNotices(nextCursor);
      }
    });
    
    if (node) observer.current.observe(node);
  }, [loading, loadingMore, nextCursor]);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/notices/${id}`, {
        method: 'DELETE',
      });
      
      if (!res.ok) {
        throw new Error('Failed to delete notice');
      }
      
      // Update state to remove the deleted notice
      setNotices((prevNotices) => prevNotices.filter((n) => n.id !== id));
      toast.success('Notice deleted successfully');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <Layout title="Notice Board - Home">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight transition-colors duration-200">Notice Board</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400 transition-colors duration-200">Stay updated with the latest announcements, events, and general news.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg border border-red-200 dark:border-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400"></div>
        </div>
      ) : notices.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-200">
          <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">No notices</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by creating a new notice.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notices.map((notice, index) => {
            if (notices.length === index + 1) {
              return (
                <div ref={lastNoticeElementRef} key={notice.id} className="h-full">
                  <NoticeCard notice={notice} onDelete={handleDelete} />
                </div>
              );
            } else {
              return <NoticeCard key={notice.id} notice={notice} onDelete={handleDelete} />;
            }
          })}
        </div>
      )}

      {loadingMore && (
        <div className="flex justify-center items-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div>
        </div>
      )}
    </Layout>
  );
}
