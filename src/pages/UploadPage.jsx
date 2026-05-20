import FileUploader from '../components/FileUploader';
import '../styles/pages/UploadPage.css';

export default function UploadPage() {
  return (
    <main className="upload-page">
      <div className="upload-hero">
        <h1 className="upload-title">ميزان</h1>
        <p className="upload-subtitle">حلّل ميزانيتك بالذكاء الاصطناعي</p>
      </div>
      <FileUploader />
    </main>
  );
}
