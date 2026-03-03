import React from "react";

const InstagramGallery = ({
  title = "Մեր քաղցր պահերը",
  text = "Տես ավելին մեր էջում ու հետևիր նոր համերին ու առաջարկներին։",
  buttonText = "Հետևել Instagram-ում",
  instagramUrl = "https://instagram.com/glazur", // <-- փոխիր
  images = [
    // <-- փոխիր նկարների URL-ները (կարող են լինել /public-ում)
    { src: "/images/ig-1.jpg", alt: "GlaZur dessert 1" },
    { src: "/images/ig-2.jpg", alt: "GlaZur dessert 2" },
    { src: "/images/ig-3.jpg", alt: "GlaZur dessert 3" },
    { src: "/images/ig-4.jpg", alt: "GlaZur dessert 4" },
    { src: "/images/ig-5.jpg", alt: "GlaZur dessert 5" },
    { src: "/images/ig-6.jpg", alt: "GlaZur dessert 6" },
  ],
}) => {
  return (
    <section className="ig-section" aria-label="Instagram gallery">
      <div className="ig-container">
        <div className="ig-header">
          <div className="ig-textBlock">
            <h2 className="ig-title">{title}</h2>
            <p className="ig-subtitle">{text}</p>
          </div>

          <a
            className="ig-button"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Follow on Instagram"
          >
            {buttonText}
            <span className="ig-buttonIcon" aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="ig-grid">
          {images.map((img, idx) => (
            <a
              className="ig-card"
              key={`${img.src}-${idx}`}
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open Instagram (image ${idx + 1})`}
            >
              <img className="ig-image" src={img.src} alt={img.alt || "GlaZur"} />
              <div className="ig-overlay">
                <div className="ig-overlayText">Դիտել Instagram-ում</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramGallery;
