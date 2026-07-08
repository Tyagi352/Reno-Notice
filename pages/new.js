import Layout from '../components/Layout';
import NoticeForm from '../components/NoticeForm';

export default function NewNotice() {
  return (
    <Layout title="Notice Board - Create Notice">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight transition-colors duration-200">Create Notice</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400 transition-colors duration-200">Fill out the form below to publish a new notice to the board.</p>
      </div>
      
      <NoticeForm />
    </Layout>
  );
}
