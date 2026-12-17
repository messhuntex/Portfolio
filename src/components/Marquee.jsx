import { Fragment } from 'react';
import { profile } from '../data/profile';

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee__group">
            {profile.marqueeItems.map((item, idx) => (
              <Fragment key={`${dup}-${idx}`}>
                <span className={`marquee__word marquee__word--${item.voice}`}>
                  {item.text}
                </span>
                <span className="marquee__sep" />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
