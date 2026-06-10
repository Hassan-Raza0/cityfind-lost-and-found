import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addItem } from '../store/itemsSlice';
import ItemForm from '../components/ui/ItemForm';
import toast from 'react-hot-toast';
import './FormPage.css';

const ReportItemPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector(s => s.items);

  const handleSubmit = async (formData) => {
    const result = await dispatch(addItem(formData));
    if (addItem.fulfilled.match(result)) {
      const refId = result.payload.data?.referenceId;
      toast.success(`✅ Report submitted! Your Ref ID: ${refId}`);
      navigate(`/items/${result.payload.data._id}`);
    } else {
      const payload = result.payload;
      if (payload?.errors?.length) {
        payload.errors.forEach(e => toast.error(e.message));
      } else {
        toast.error(payload?.message || 'Failed to submit report');
      }
    }
  };

  return (
    <div className="form-page">
      <div className="page-header">
        <div className="container">
          <h1>📋 Report an Item</h1>
          <p>Fill in the details to report a lost or found item — takes under 2 minutes</p>
        </div>
      </div>
      <div className="container form-page-body">
        <div className="form-card">
          <h2 className="form-card-title">Item Report Form</h2>
          <p className="form-card-subtitle">Fields marked with * are required. You'll receive a unique Reference ID after submission to track your report.</p>
          <ItemForm onSubmit={handleSubmit} loading={loading} />
        </div>
        <aside className="tips-panel">
          <h3>📌 Tips for a Better Report</h3>
          <ul className="tips-list">
            <li>Be specific in the description — brand, color, size</li>
            <li>Include unique identifiers (serial number, engraving)</li>
            <li>Provide an accurate location and date</li>
            <li>Add a photo URL if you have one</li>
            <li>Keep your contact info up to date</li>
            <li>Mention any reward to boost visibility</li>
          </ul>
          <div className="tip-highlight">
            <strong>💡 Save your Reference ID!</strong>
            After submitting, note down your Ref ID. You'll need it to track or update your report.
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ReportItemPage;
