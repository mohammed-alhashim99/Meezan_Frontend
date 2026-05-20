import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadFile, categorizeTransactions } from '../utilities/api';
import '../styles/components/FileUploader.css';

export default function FileUploader() {
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef();
  const navigate = useNavigate();

  const handleFile = async (file) => {
    if (!file) return;
    setError('');
    setLoading(true);
    try {
      const { data: uploadData } = await uploadFile(file);
      const { data: categorized } = await categorizeTransactions(uploadData.transactions);
      navigate('/dashboard', { state: { transactions: categorized.transactions } });
    } catch (err) {
      setError(err.response?.data?.error || 'حدث خطأ، حاول مرة ثانية');
    } finally {
      setLoading(false);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="file-uploader">
      <div
        className={`drop-zone ${dragging ? 'drop-zone--active' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current.click()}
      >
        <span className="drop-icon">📂</span>
        <p>اسحب كشف حسابك هنا أو اضغط للاختيار</p>
        <small>CSV أو PDF — حتى ٣ أشهر / ٥٠٠ معاملة</small>
        <input
          ref={inputRef}
          type="file"
          accept=".csv,.pdf"
          hidden
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </div>

      {loading && <p className="uploader-status">جاري التحليل...</p>}
      {error && <p className="uploader-error">{error}</p>}
    </div>
  );
}
