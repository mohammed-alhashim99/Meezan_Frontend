import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadFile, categorizeTransactions } from '../utilities/api';
import '../styles/components/FileUploader.css';

const MAX_SIZE_MB = 10;

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileUploader() {
  const [dragging, setDragging]   = useState(false);
  const [selected, setSelected]   = useState(null);   // { name, size }
  const [loading, setLoading]     = useState(false);
  const [progress, setProgress]   = useState('');
  const [error, setError]         = useState('');
  const inputRef = useRef();
  const navigate = useNavigate();

  // ── Validation ──────────────────────────────────────────────────────────
  const validate = (file) => {
    if (!file) return 'لم يتم اختيار ملف';
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['csv', 'pdf'].includes(ext)) return 'الملف يجب أن يكون CSV أو PDF';
    if (file.size > MAX_SIZE_MB * 1024 * 1024) return `حجم الملف يتجاوز ${MAX_SIZE_MB} MB`;
    return null;
  };

  // ── Upload flow ──────────────────────────────────────────────────────────
  const handleFile = async (file) => {
    const validationError = validate(file);
    if (validationError) { setError(validationError); return; }

    setError('');
    setSelected({ name: file.name, size: file.size });
    setLoading(true);
    setProgress('جاري قراءة الملف...');

    try {
      const { data: uploadData } = await uploadFile(file);
      setProgress(`تم استخراج ${uploadData.transaction_count} معاملة — جاري التصنيف...`);

      const { data: categorized } = await categorizeTransactions(uploadData.transactions);

      navigate('/dashboard', {
        state: {
          transactions:      categorized.transactions,
          file_name:         uploadData.file_name,
          transaction_count: uploadData.transaction_count,
        },
      });
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'حدث خطأ غير متوقع';
      setError(msg);
      setLoading(false);
      setProgress('');
      setSelected(null);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const reset = () => {
    setSelected(null);
    setError('');
    setProgress('');
    if (inputRef.current) inputRef.current.value = '';
  };

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="file-uploader">
      {/* Drop zone — hidden while loading */}
      {!loading && !selected && (
        <div
          className={`drop-zone ${dragging ? 'drop-zone--active' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && inputRef.current.click()}
        >
          <span className="drop-icon">📂</span>
          <p className="drop-main">اسحب كشف حسابك هنا أو اضغط للاختيار</p>
          <p className="drop-sub">CSV أو PDF · حتى {MAX_SIZE_MB} MB · ٣ أشهر / ٥٠٠ معاملة</p>
          <p className="drop-banks">يدعم: الراجحي · الأهلي · إنماء · الرياض</p>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.pdf"
            hidden
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>
      )}

      {/* Selected file info */}
      {selected && !loading && (
        <div className="file-info">
          <span className="file-info__icon">
            {selected.name.endsWith('.pdf') ? '📄' : '📊'}
          </span>
          <span className="file-info__name">{selected.name}</span>
          <span className="file-info__size">{formatSize(selected.size)}</span>
          <button className="file-info__remove" onClick={reset} aria-label="إزالة">✕</button>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="uploader-loading">
          <div className="spinner" />
          <p>{progress}</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="uploader-error">
          <span>⚠️</span> {error}
        </div>
      )}

      {/* Upload button (shown after file selected but before submitting) */}
      {selected && !loading && (
        <button
          className="btn-upload"
          onClick={() => {
            if (inputRef.current?.files[0]) handleFile(inputRef.current.files[0]);
          }}
        >
          تحليل الكشف
        </button>
      )}
    </div>
  );
}
