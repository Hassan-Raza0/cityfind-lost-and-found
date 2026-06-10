import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiCalendar, FiEye } from 'react-icons/fi';
import { format } from 'date-fns';
import './ItemCard.css';

const EMOJI = { Electronics:'📱','Wallet & Cards':'👛',Keys:'🔑',Clothing:'👔',Jewelry:'💍',Bags:'👜',Documents:'📄',Pets:'🐾',Toys:'🧸',Other:'📦' };

const ItemCard = ({ item }) => (
  <Link to={`/items/${item._id}`} className="item-card">
    <div className={`item-card-header ${item.type}`}>
      <span className="item-emoji">{EMOJI[item.category] || '📦'}</span>
      <span className={`tag tag-${item.type}`}>{item.type === 'lost' ? '🔴 Lost' : '🟢 Found'}</span>
    </div>
    <div className="item-card-body">
      <h3 className="item-title">{item.title}</h3>
      <p className="item-description">{item.description}</p>
      <div className="item-meta">
        <span className="meta-item"><FiMapPin size={12} />{item.location?.area}, {item.location?.city}</span>
        <span className="meta-item"><FiCalendar size={12} />{format(new Date(item.date), 'MMM d, yyyy')}</span>
      </div>
      <div className="item-footer">
        <span className="item-category">{item.category}</span>
        <span className="item-views"><FiEye size={12} /> {item.views || 0}</span>
      </div>
    </div>
  </Link>
);

export default ItemCard;
