import { useState } from "react";
import { fmtPeso } from "../utils/helpers.js";
import { Stars } from "./SharedUI.jsx";

export default function DetailModal({ item, onClose, openBooking, users = [] }) {
  const imgs = (item.images && item.images.length > 0) ? item.images : item.image ? [item.image] : [];
  const [activeImg, setActiveImg] = useState(0);
  const vendor = users.find(u => u.id === item.vendorId);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>

        {/* Hero image + thumbnail strip */}
        <div style={{position:"relative"}}>
          <button className="modal-close-top" onClick={onClose} aria-label="Close">
            <i className="fa-solid fa-xmark"/>
          </button>
          {imgs.length > 0 && (
            <>
              <img src={imgs[activeImg] || imgs[0]} alt={item.name} className="modal-hero-img" />
              {imgs.length > 1 && (
                <div style={{display:"flex",gap:"0.5rem",padding:"0.5rem",background:"#000",overflowX:"auto"}}>
                  {imgs.map((src, i) => (
                    <img key={i} src={src} alt={`Photo ${i + 1}`}
                      onClick={() => setActiveImg(i)}
                      style={{width:60,height:45,objectFit:"cover",cursor:"pointer",borderRadius:4,
                        border:`2px solid ${activeImg === i ? "var(--teal)" : "transparent"}`,
                        flexShrink:0, opacity:activeImg === i ? 1 : 0.65, transition:"all .2s"}} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="modal-body">
          {/* Name + price header */}
          <div className="modal-header-row">
            <div style={{flex:1,minWidth:0}}>
              <h2 className="modal-title">{item.name}</h2>
              <div className="card-loc">
                <i className="fa-solid fa-location-dot"/> {item.location}
              </div>
            </div>
            <div className="modal-price-col">
              <div className="modal-price">{fmtPeso(item.price)}</div>
              <div className="modal-price-unit">{item.itemType === "car" ? "per day" : item.pricingType === "per_van" ? "per group" : "per person"}</div>
              <div style={{marginTop:"0.35rem"}}><Stars rating={item.rating} /></div>
            </div>
          </div>

          {/* Vendor row — full width so it never gets squeezed on mobile */}
          {vendor && (
            <div style={{display:"flex",alignItems:"center",gap:"0.5rem",marginTop:"0.4rem",marginBottom:"0.1rem"}}>
              <div style={{width:22,height:22,borderRadius:"50%",overflow:"hidden",flexShrink:0,border:"1px solid var(--border)"}}>
                {vendor.profilePhoto
                  ? <img src={vendor.profilePhoto} alt={vendor.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                  : <div style={{width:"100%",height:"100%",background:"linear-gradient(135deg,var(--ocean),var(--teal))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.6rem",color:"#fff"}}>
                      <i className="fa-solid fa-building"/>
                    </div>
                }
              </div>
              <span style={{fontSize:"0.8rem",color:"var(--muted)",fontWeight:600,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                {vendor.company || vendor.name}
              </span>
            </div>
          )}

          {/* Meta grid */}
          <div className="modal-meta">
            <div className="meta-item">
              <span className="meta-label">Type</span>
              <span className="meta-val"><span className="tag">{item.type || item.category}</span></span>
            </div>
            {item.itemType === "car" ? <>
              <div className="meta-item">
                <span className="meta-label">Seats</span>
                <span className="meta-val"><i className="fa-solid fa-users"/> {item.seats}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Fuel</span>
                <span className="meta-val"><i className="fa-solid fa-gas-pump"/> {item.fuel}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Transmission</span>
                <span className="meta-val"><i className="fa-solid fa-gears"/> {item.transmission}</span>
              </div>
              {item.mileage > 0 && (
                <div className="meta-item">
                  <span className="meta-label">Mileage</span>
                  <span className="meta-val"><i className="fa-solid fa-road"/> {Number(item.mileage).toLocaleString()} km</span>
                </div>
              )}
              <div className="meta-item">
                <span className="meta-label">Driver</span>
                <span className="meta-val">
                  {item.withDriver
                    ? <span style={{color:"#059669",fontWeight:700}}><i className="fa-solid fa-circle-check"/> Included</span>
                    : <span style={{color:"var(--muted)"}}><i className="fa-solid fa-circle-xmark"/> Self-drive</span>}
                </span>
              </div>
            </> : <>
              <div className="meta-item">
                <span className="meta-label">Duration</span>
                <span className="meta-val"><i className="fa-solid fa-calendar-days"/> {item.duration}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Group Size</span>
                <span className="meta-val"><i className="fa-solid fa-users"/> Max {item.groupSize}</span>
              </div>
            </>}
          </div>

          <p className="modal-desc">{item.description}</p>

          {Array.isArray(item.features) && item.features.length > 0 && (
            <div className="modal-includes">
              <h4>Package Details</h4>
              <div className="include-list">
                {item.features.map((f, i) => (
                  <span key={i} className="include-tag"><i className="fa-solid fa-check"/> {f}</span>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(item.includes) && item.includes.length > 0 && (
            <div className="modal-includes">
              <h4>What's Included</h4>
              <div className="include-list">
                {item.includes.map((inc, i) => (
                  <span key={i} className="include-tag"><i className="fa-solid fa-check"/> {inc}</span>
                ))}
              </div>
            </div>
          )}

          <div className="modal-actions">
            {item.available && (
              <button className="book-now-btn" style={{flex:1,margin:0}}
                onClick={() => { onClose(); openBooking(item, item.itemType); }}>
                <i className="fa-solid fa-calendar-check"/> Book Now
              </button>
            )}
            <button onClick={onClose} className="modal-close-btn">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
