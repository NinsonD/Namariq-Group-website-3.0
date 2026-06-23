import { projectsDT } from '@/types/project-d-t';
import emaratiSchool from '../../public/assets/img/project/recent-works/emarati-school-2026.jpg';
import westinRak from '../../public/assets/img/project/recent-works/westin-rak-2026.jpg';
import sportsBay from '../../public/assets/img/project/recent-works/sports-bay-2026.jpg';
import dxbTerminal3 from '../../public/assets/img/project/recent-works/dxb-terminal-3-2026.jpg';

const recentWorksData: projectsDT[] = [
    {
        id: 1,
        title: 'Emarati School',
        year: '2026',
        image: emaratiSchool,
        altText: 'Emarati School - 2026',
        link: '/portfolio-details-gallery-light',
    },
    {
        id: 2,
        title: 'WestIn RAK',
        year: '2026',
        image: westinRak,
        altText: 'WestIn RAK - 2026',
        link: '/portfolio-details-gallery-light',
    },
    {
        id: 3,
        title: 'Sports bay',
        year: '2026',
        image: sportsBay,
        altText: 'Sports bay - 2026',
        link: '/portfolio-details-gallery-light',
    },
    {
        id: 4,
        title: 'DXB Terminal 3',
        year: '2026',
        image: dxbTerminal3,
        altText: 'DXB Terminal 3 - 2026',
        link: '/portfolio-details-gallery-light',
    },
];

export default recentWorksData;
