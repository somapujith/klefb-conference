import { useEffect } from 'react';
import { CONFERENCE, CONFERENCE_SHORT } from '../data/conference';

/** Sets the tab title: "Committee · AIQSEC 2027", or the full conference title on the home page. */
export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} · ${CONFERENCE_SHORT}`
      : `${CONFERENCE_SHORT} · ${CONFERENCE.name}`;
  }, [pageTitle]);
}
