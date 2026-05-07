import { useState } from 'react';
import { isFavourite, toggleFavourite } from '../utils/storage';
import { useToast } from '../context/ToastContext';

export default function DonorCard({ donor, index = 0 }) {
  const showToast = useToast();
  const [fav, setFav] = useState(isFavourite(donor.id));

  const availText = donor.available ? 'Available' : 'Unavailable';
  const availCls = donor.available ? 'yes' : 'no';
  const delay = Math.min(index * 0.05, 0.4);

  function handleToggleFav() {
    const isNowFav = toggleFavourite(donor.id);
    setFav(isNowFav);
    showToast(isNowFav ? 'Added to favourites' : 'Removed from favourites', 'info');
  }

  function handleContact(type) {
    if (type === 'call') {
      showToast(`Calling ${donor.name} at ${donor.phone}`, 'info');
    } else {
      showToast(`Opening message to ${donor.name}`, 'info');
    }
  }

  return (
    <div
      className={`donor-card ${fav ? 'is-fav' : ''}`}
      style={{ animationDelay: `${delay}s` }}
      data-id={donor.id}
    >
      <div className="card-top">
        {donor.photo ? (
          <img
            src={donor.photo}
            alt={donor.name}
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid var(--red-mid)',
            }}
            loading="lazy"
          />
        ) : (
          <div className="blood-badge">{donor.bloodGroup}</div>
        )}
        <div className="card-info">
          <div className="card-name">{donor.name}</div>
          <div className="card-sub">
            <span className={`avail-dot ${availCls}`}></span>
            <span className={`avail-text ${availCls}`}>{availText}</span>
            &nbsp;·&nbsp;
            <span
              className="pill pill-red"
              style={{ padding: '2px 8px', fontSize: '0.72rem' }}
            >
              {donor.bloodGroup}
            </span>
          </div>
        </div>
        <button
          className={`fav-btn ${fav ? 'active' : ''}`}
          title={fav ? 'Remove from favourites' : 'Add to favourites'}
          onClick={handleToggleFav}
          aria-label="Favourite"
        >
          {fav ? '♥' : '♡'}
        </button>
      </div>

      <div className="card-divider"></div>

      <div className="card-meta">
        <div className="meta-item">📍 {donor.city}</div>
        <div className="meta-item">🎂 Age {donor.age}</div>
        <div className="meta-item">
          💉 {donor.donations || 0} donation{donor.donations !== 1 ? 's' : ''}
        </div>
        <div className="meta-item">📅 Last: {donor.lastDonated || '—'}</div>
      </div>

      <div className="card-actions">
        <button
          className="btn btn-call btn-sm"
          onClick={() => handleContact('call')}
        >
          📞 Call
        </button>
        <button
          className="btn btn-msg btn-sm"
          onClick={() => handleContact('msg')}
        >
          💬 Message
        </button>
      </div>
    </div>
  );
}
